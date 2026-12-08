// The C ABI the host calls: a handful of pdfium operations on one document at a time.
//
// Pointers and lengths are offsets and sizes in the module's linear memory.
// The host allocates input buffers with the exported malloc, and frees what a call returns with the
// exported free (or drops the whole instance).
// A call that fails returns a negative PW_ERR_* code, except pw_open, which returns 0.
//
// The calls mirror what pdfium-render 0.9.3 does for pdfium-embed, so the outputs compare
// one to one with native pdfium.

#include <stdint.h>
#include <stdlib.h>
#include <string.h>

#include "public/fpdf_edit.h"
#include "public/fpdf_formfill.h"
#include "public/fpdf_ppo.h"
#include "public/fpdf_save.h"
#include "public/fpdf_sysfontinfo.h"
#include "public/fpdf_text.h"
#include "public/fpdfview.h"

#define PW_EXPORT(name) extern "C" __attribute__((export_name(name)))

enum : int32_t {
  PW_ERR_ARGUMENT = -1,
  PW_ERR_PAGE = -2,
  PW_ERR_TEXT = -3,
  PW_ERR_TEXT_TOO_LONG = -4,
  PW_ERR_ALLOC = -5,
  PW_ERR_BOUNDS = -6,
  PW_ERR_TOO_LARGE = -7,
  PW_ERR_COPY = -8,
};

namespace {

struct Document {
  FPDF_DOCUMENT doc;
  FPDF_FORMHANDLE form;  // Null unless the document has a form, as in pdfium-render.
  FPDF_FORMFILLINFO form_info;
  unsigned char* bytes;  // pdfium reads the document from here until it is closed.
};

// The host's fallback font for CJK text, read on demand; its size is 0 when there is none.
extern "C" __attribute__((import_module("pdfium_host"), import_name("fallback_font_size")))
uint32_t host_fallback_font_size();
extern "C" __attribute__((import_module("pdfium_host"), import_name("fallback_font_read")))
int32_t host_fallback_font_read(unsigned char* buffer, uint32_t len);

// The one font handle this font info hands out.
char g_fallback_handle;

bool IsCjk(int charset) {
  return charset == FXFONT_SHIFTJIS_CHARSET || charset == FXFONT_HANGEUL_CHARSET ||
         charset == FXFONT_GB2312_CHARSET || charset == FXFONT_CHINESEBIG5_CHARSET;
}

// pdfium asks here for each font a document names but does not embed.
// Fonts it has compiled in (the standard 14 and their aliases, and the generic serif and sans
// substitutes) need no answer; for CJK, which pdfium has no font for, the host's fallback font
// answers.
void* MapFont(FPDF_SYSFONTINFO*, int, FPDF_BOOL, int charset, int, const char*, FPDF_BOOL*) {
  return IsCjk(charset) && host_fallback_font_size() > 0 ? &g_fallback_handle : nullptr;
}

// The whole font for table 0, nothing for any other table, as for a font file that is not a
// TrueType collection.
unsigned long GetFontData(FPDF_SYSFONTINFO*, void* font, unsigned int table,
                          unsigned char* buffer, unsigned long size) {
  if (font != &g_fallback_handle || table != 0) {
    return 0;
  }
  uint32_t total = host_fallback_font_size();
  if (buffer && size >= total && host_fallback_font_read(buffer, total) != 0) {
    return 0;
  }
  return total;
}

void DeleteFont(FPDF_SYSFONTINFO*, void*) {}

// Version 2 skips enumeration: pdfium never lists or opens system fonts.
FPDF_SYSFONTINFO g_font_info = {};

Document* AsDocument(int32_t handle) {
  return reinterpret_cast<Document*>(static_cast<uintptr_t>(handle));
}

// One character of a page, as pw_page_chars writes it.
struct PageChar {
  uint32_t unicode;
  float left;
  float bottom;
  float right;
  float top;
};
static_assert(sizeof(PageChar) == 20);

// A growing malloc'd buffer that pdfium saves a document into, up to `max` bytes.
// `write` comes first, so the FPDF_FILEWRITE pdfium calls back with is this struct.
struct Output {
  FPDF_FILEWRITE write;
  unsigned char* bytes;
  size_t len;
  size_t cap;
  size_t max;
  bool too_large;
  bool alloc_failed;
};

int WriteBlock(FPDF_FILEWRITE* write, const void* data, unsigned long size) {
  auto* output = reinterpret_cast<Output*>(write);
  if (size > output->max - output->len) {
    output->too_large = true;
    return 0;
  }
  size_t needed = output->len + size;
  if (needed > output->cap) {
    size_t cap = output->cap < 65536 ? 65536 : output->cap;
    while (cap < needed) {
      cap = cap > output->max / 2 ? output->max : cap * 2;
    }
    auto* grown = static_cast<unsigned char*>(realloc(output->bytes, cap));
    if (!grown) {
      output->alloc_failed = true;
      return 0;
    }
    output->bytes = grown;
    output->cap = cap;
  }
  memcpy(output->bytes + output->len, data, size);
  output->len = needed;
  return 1;
}

}  // namespace

PW_EXPORT("pw_init") void pw_init() {
  FPDF_LIBRARY_CONFIG config = {};
  config.version = 2;
  FPDF_InitLibraryWithConfig(&config);
  g_font_info.version = 2;
  g_font_info.MapFont = MapFont;
  g_font_info.GetFontData = GetFontData;
  g_font_info.DeleteFont = DeleteFont;
  FPDF_SetSystemFontInfo(&g_font_info);
}

// Opens the `len` bytes at `bytes`, taking ownership of that malloc'd buffer.
// Returns a document handle, or 0 with the reason in pw_last_error().
PW_EXPORT("pw_open") int32_t pw_open(unsigned char* bytes, uint32_t len) {
  auto* document = static_cast<Document*>(calloc(1, sizeof(Document)));
  if (!document) {
    free(bytes);
    return 0;
  }
  document->bytes = bytes;
  document->doc = FPDF_LoadMemDocument64(bytes, len, nullptr);
  if (!document->doc) {
    free(bytes);
    free(document);
    return 0;
  }
  document->form_info.version = 2;
  FPDF_FORMHANDLE form =
      FPDFDOC_InitFormFillEnvironment(document->doc, &document->form_info);
  if (form && FPDF_GetFormType(document->doc) == FORMTYPE_NONE) {
    FPDFDOC_ExitFormFillEnvironment(form);
    form = nullptr;
  }
  document->form = form;
  return static_cast<int32_t>(reinterpret_cast<uintptr_t>(document));
}

PW_EXPORT("pw_last_error") int32_t pw_last_error() {
  return static_cast<int32_t>(FPDF_GetLastError());
}

PW_EXPORT("pw_page_count") int32_t pw_page_count(int32_t handle) {
  return FPDF_GetPageCount(AsDocument(handle)->doc);
}

// 1 when the document has an encryption dictionary, as pdfium-embed's is_encrypted.
PW_EXPORT("pw_is_encrypted") int32_t pw_is_encrypted(int32_t handle) {
  return FPDF_GetSecurityHandlerRevision(AsDocument(handle)->doc) != -1;
}

// Writes the page's width and height in points, after rotation, to `out[0]` and `out[1]`.
PW_EXPORT("pw_page_size") int32_t pw_page_size(int32_t handle, int32_t index, float* out) {
  FS_SIZEF size;
  if (!FPDF_GetPageSizeByIndexF(AsDocument(handle)->doc, index, &size)) {
    return PW_ERR_PAGE;
  }
  out[0] = size.width;
  out[1] = size.height;
  return 0;
}

// The page's text inside its bounding box as UTF-16LE: writes a malloc'd buffer to `out[0]` and its
// length in code units to `out[1]`.
// Fails with PW_ERR_TEXT_TOO_LONG, before it allocates the text, when the page has more than
// `max_chars` characters.
PW_EXPORT("pw_page_text")
int32_t pw_page_text(int32_t handle, int32_t index, int32_t max_chars, uint32_t* out) {
  FPDF_PAGE page = FPDF_LoadPage(AsDocument(handle)->doc, index);
  if (!page) {
    return PW_ERR_PAGE;
  }
  int32_t result = 0;
  FPDF_TEXTPAGE text = FPDFText_LoadPage(page);
  FS_RECTF box;
  if (!text) {
    result = PW_ERR_TEXT;
  } else if (FPDFText_CountChars(text) > max_chars) {
    result = PW_ERR_TEXT_TOO_LONG;
  } else if (!FPDF_GetPageBoundingBox(page, &box)) {
    result = PW_ERR_TEXT;
  } else {
    int units = FPDFText_GetBoundedText(text, box.left, box.top, box.right, box.bottom,
                                        nullptr, 0);
    auto* buffer = static_cast<unsigned short*>(malloc((static_cast<size_t>(units) + 1) * 2));
    if (!buffer) {
      result = PW_ERR_ALLOC;
    } else {
      if (units > 0) {
        units = FPDFText_GetBoundedText(text, box.left, box.top, box.right, box.bottom,
                                        buffer, units);
      }
      out[0] = static_cast<uint32_t>(reinterpret_cast<uintptr_t>(buffer));
      out[1] = static_cast<uint32_t>(units < 0 ? 0 : units);
    }
  }
  if (text) {
    FPDFText_ClosePage(text);
  }
  FPDF_ClosePage(page);
  return result;
}

// Every character of the page, in pdfium's text order, as PageChar records: its Unicode value
// (FPDFText_GetUnicode) and its tight box in page coordinates (FPDFText_GetCharBox).
// Writes a malloc'd array to `out[0]` and its length to `out[1]`.
// Fails with PW_ERR_TEXT_TOO_LONG, before it allocates the array, when the page has more than
// `max_chars` characters.
PW_EXPORT("pw_page_chars")
int32_t pw_page_chars(int32_t handle, int32_t index, int32_t max_chars, uint32_t* out) {
  FPDF_PAGE page = FPDF_LoadPage(AsDocument(handle)->doc, index);
  if (!page) {
    return PW_ERR_PAGE;
  }
  int32_t result = 0;
  FPDF_TEXTPAGE text = FPDFText_LoadPage(page);
  int count = text ? FPDFText_CountChars(text) : -1;
  if (count < 0) {
    result = PW_ERR_TEXT;
  } else if (count > max_chars) {
    result = PW_ERR_TEXT_TOO_LONG;
  } else {
    // calloc checks the size for overflow; one record keeps a page without text from
    // allocating nothing.
    auto* chars = static_cast<PageChar*>(calloc(count > 0 ? count : 1, sizeof(PageChar)));
    if (!chars) {
      result = PW_ERR_ALLOC;
    } else {
      for (int i = 0; i < count; ++i) {
        double left = 0, right = 0, bottom = 0, top = 0;
        FPDFText_GetCharBox(text, i, &left, &right, &bottom, &top);
        chars[i] = {FPDFText_GetUnicode(text, i), static_cast<float>(left),
                    static_cast<float>(bottom), static_cast<float>(right),
                    static_cast<float>(top)};
      }
      out[0] = static_cast<uint32_t>(reinterpret_cast<uintptr_t>(chars));
      out[1] = static_cast<uint32_t>(count);
    }
  }
  if (text) {
    FPDFText_ClosePage(text);
  }
  FPDF_ClosePage(page);
  return result;
}

// Writes the page's visible box in page coordinates, its crop box intersected with its media
// box with inherited boxes resolved (FPDF_GetPageBoundingBox), to `out[0..4]` as left, bottom,
// right, top, and its intrinsic clockwise rotation in quarter turns (FPDFPage_GetRotation) to
// `out[4]`, as a float.
PW_EXPORT("pw_page_geometry") int32_t pw_page_geometry(int32_t handle, int32_t index, float* out) {
  FPDF_PAGE page = FPDF_LoadPage(AsDocument(handle)->doc, index);
  if (!page) {
    return PW_ERR_PAGE;
  }
  FS_RECTF box;
  int rotation = FPDFPage_GetRotation(page);
  int32_t result = PW_ERR_PAGE;
  if (FPDF_GetPageBoundingBox(page, &box) && rotation >= 0) {
    out[0] = box.left;
    out[1] = box.bottom;
    out[2] = box.right;
    out[3] = box.top;
    out[4] = static_cast<float>(rotation);
    result = 0;
  }
  FPDF_ClosePage(page);
  return result;
}

// Copies `count` pages from `start` into a new document and saves it as a PDF: writes a malloc'd
// buffer to `out[0]` and its length in bytes to `out[1]`.
// Fails with PW_ERR_PAGE when the range is empty or past the last page, and with
// PW_ERR_TOO_LARGE as soon as the PDF would grow past `max_bytes`.
PW_EXPORT("pw_copy_pages")
int32_t pw_copy_pages(int32_t handle, int32_t start, int32_t count, uint32_t max_bytes,
                      uint32_t* out) {
  FPDF_DOCUMENT source = AsDocument(handle)->doc;
  int pages = FPDF_GetPageCount(source);
  if (start < 0 || count <= 0 || start >= pages || count > pages - start) {
    return PW_ERR_PAGE;
  }
  auto* indices = static_cast<int*>(calloc(count, sizeof(int)));
  if (!indices) {
    return PW_ERR_ALLOC;
  }
  for (int i = 0; i < count; ++i) {
    indices[i] = start + i;
  }
  FPDF_DOCUMENT copy = FPDF_CreateNewDocument();
  if (!copy) {
    free(indices);
    return PW_ERR_ALLOC;
  }
  Output output = {};
  output.write.version = 1;
  output.write.WriteBlock = WriteBlock;
  output.max = max_bytes;
  bool imported = FPDF_ImportPagesByIndex(copy, source, indices, count, 0);
  free(indices);
  // Flags 0 saves the whole document, as pdfium-render's save_to_bytes does.
  bool saved = imported && FPDF_SaveAsCopy(copy, &output.write, 0);
  FPDF_CloseDocument(copy);
  int32_t result = 0;
  if (output.alloc_failed) {
    result = PW_ERR_ALLOC;
  } else if (output.too_large) {
    result = PW_ERR_TOO_LARGE;
  } else if (!saved) {
    result = PW_ERR_COPY;
  }
  if (result != 0) {
    free(output.bytes);
    return result;
  }
  out[0] = static_cast<uint32_t>(reinterpret_cast<uintptr_t>(output.bytes));
  out[1] = static_cast<uint32_t>(output.len);
  return 0;
}

// Renders the page into a `width` x `height` RGBA bitmap on white, with annotations and form
// fields, as pdfium-render's defaults do.
// Writes the bitmap handle to `out[0]` and its pixels (stride width * 4) to `out[1]`; release it
// with pw_bitmap_destroy.
PW_EXPORT("pw_render")
int32_t pw_render(int32_t handle, int32_t index, int32_t width, int32_t height, uint32_t* out) {
  if (width <= 0 || height <= 0 || width > 16384 || height > 16384) {
    return PW_ERR_BOUNDS;
  }
  Document* document = AsDocument(handle);
  FPDF_PAGE page = FPDF_LoadPage(document->doc, index);
  if (!page) {
    return PW_ERR_PAGE;
  }
  FPDF_BITMAP bitmap = FPDFBitmap_CreateEx(width, height, FPDFBitmap_BGRA, nullptr, 0);
  if (!bitmap) {
    FPDF_ClosePage(page);
    return PW_ERR_ALLOC;
  }
  FPDFBitmap_FillRect(bitmap, 0, 0, width, height, 0xFFFFFFFF);
  const int flags = FPDF_ANNOT | FPDF_REVERSE_BYTE_ORDER;
  FPDF_RenderPageBitmap(bitmap, page, 0, 0, width, height, 0, flags);
  if (document->form) {
    FPDF_FFLDraw(document->form, bitmap, page, 0, 0, width, height, 0, flags);
  }
  FPDF_ClosePage(page);
  out[0] = static_cast<uint32_t>(reinterpret_cast<uintptr_t>(bitmap));
  out[1] = static_cast<uint32_t>(reinterpret_cast<uintptr_t>(FPDFBitmap_GetBuffer(bitmap)));
  return 0;
}

PW_EXPORT("pw_bitmap_destroy") void pw_bitmap_destroy(int32_t bitmap) {
  FPDFBitmap_Destroy(reinterpret_cast<FPDF_BITMAP>(static_cast<uintptr_t>(bitmap)));
}

// Test hooks for the host's safety tests: a trap, as a CHECK failure in pdfium raises, and a
// loop that never returns.
PW_EXPORT("pw_test_trap") void pw_test_trap() {
  __builtin_trap();
}

PW_EXPORT("pw_test_spin") int32_t pw_test_spin(int32_t seed) {
  volatile int32_t x = seed;
  for (;;) {
    x = x * 1103515245 + 12345;
  }
  return x;
}
