// The C ABI the host calls: a handful of pdfium operations on one document at a time.
//
// Pointers and lengths are offsets and sizes in the module's linear memory.
// The host allocates input buffers with the exported malloc, and frees what a call returns with the
// exported free (or drops the whole instance).
// A call that fails returns a negative PW_ERR_* code, except pw_open and pw_open_password, which
// return 0.
//
// The calls that open, copy and render mirror what pdfium-render 0.9.3 does for pdfium-embed, so
// their outputs compare one to one with native pdfium.
// The text calls read pdfium's characters through NextChar.

#include <stdint.h>
#include <stdlib.h>
#include <string.h>

#include <algorithm>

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
  FPDF_PAGE page;        // The page loaded last, or null.
  int32_t page_index;
};

// The host's fallback font for CJK text, read on demand; its size is 0 when there is none.
extern "C" __attribute__((import_module("pdfium_host"), import_name("fallback_font_size")))
uint32_t host_fallback_font_size();
extern "C" __attribute__((import_module("pdfium_host"), import_name("fallback_font_read")))
int32_t host_fallback_font_read(unsigned char* buffer, uint32_t len);

// Appends `len` bytes to the copy pw_copy_pages is saving, which the host keeps.
// Returns 0, PW_COPY_TOO_LARGE when the copy would grow past the host's limit,
// PW_COPY_NO_MEMORY when the host cannot hold it, or anything else for a call the host rejects.
extern "C" __attribute__((import_module("pdfium_host"), import_name("copy_write")))
int32_t host_copy_write(const void* data, uint32_t len);
enum : int32_t {
  PW_COPY_TOO_LARGE = 1,
  PW_COPY_NO_MEMORY = 2,
};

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

// The page at `index`, or null when it cannot be loaded.
// The document keeps it until another page is asked for, since loading a page parses all of its
// content.
FPDF_PAGE LoadPage(Document* document, int32_t index) {
  if (!document->page || document->page_index != index) {
    if (document->page) {
      FPDF_ClosePage(document->page);
    }
    document->page = FPDF_LoadPage(document->doc, index);
    document->page_index = index;
  }
  return document->page;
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

// Reads the character at `*index` of the page's `count`, and moves `*index` past it.
// pdfium lists most characters above U+FFFF as their two UTF-16 surrogates, each with the box of
// the whole character, and in reverse order in right-to-left text; either way they are one
// character here, and a surrogate without its other half stays one.
// U+0002 is pdfium's mark for a hyphen at a line end, after which it generates no line break.
// A glyph without a Unicode value has its character code instead, which can be 2 too and reads as
// U+FFFD here.
PageChar NextChar(FPDF_TEXTPAGE text, int count, int* index) {
  const int i = (*index)++;
  double left = 0, right = 0, bottom = 0, top = 0;
  FPDFText_GetCharBox(text, i, &left, &right, &bottom, &top);
  uint32_t unicode = FPDFText_GetUnicode(text, i);
  if (unicode >= 0xD800 && unicode <= 0xDFFF && *index < count) {
    const uint32_t next = FPDFText_GetUnicode(text, *index);
    const uint32_t high = std::min(unicode, next), low = std::max(unicode, next);
    double next_left = 0, next_right = 0, next_bottom = 0, next_top = 0;
    FPDFText_GetCharBox(text, *index, &next_left, &next_right, &next_bottom, &next_top);
    if (high >= 0xD800 && high <= 0xDBFF && low >= 0xDC00 && low <= 0xDFFF && next_left == left &&
        next_right == right && next_bottom == bottom && next_top == top) {
      unicode = 0x10000 + ((high - 0xD800) << 10) + (low - 0xDC00);
      ++*index;
    }
  } else if (unicode == 0x2 && FPDFText_IsHyphen(text, i) != 1) {
    unicode = 0xFFFD;
  }
  return {unicode, static_cast<float>(left), static_cast<float>(bottom),
          static_cast<float>(right), static_cast<float>(top)};
}

// Writes a character NextChar read as UTF-16 to `out`, and returns the one or two units it took.
// A hyphen at a line end is written as the hyphen it is, and what is no Unicode scalar value, such
// as half of a surrogate pair or a large character code, as U+FFFD.
uint32_t WriteUtf16(uint32_t unicode, unsigned short* out) {
  if (unicode == 0x2) {
    unicode = '-';
  } else if ((unicode >= 0xD800 && unicode <= 0xDFFF) || unicode > 0x10FFFF) {
    unicode = 0xFFFD;
  }
  if (unicode <= 0xFFFF) {
    out[0] = static_cast<unsigned short>(unicode);
    return 1;
  }
  out[0] = static_cast<unsigned short>(0xD800 + ((unicode - 0x10000) >> 10));
  out[1] = static_cast<unsigned short>(0xDC00 + (unicode & 0x3FF));
  return 2;
}

// One text run of a page, as pw_page_segments writes it: its rectangle in page coordinates and
// the length of its text in UTF-16 units, which follows all the records. Like PageChar, it is
// five four-byte words.
struct PageSegment {
  float left;
  float bottom;
  float right;
  float top;
  uint32_t units;
};
static_assert(sizeof(PageSegment) == 20);

// Streams the document pdfium saves to the host, which keeps it outside linear memory.
// `write` comes first, so the FPDF_FILEWRITE pdfium calls back with is this struct.
// `status` keeps the host's first refusal: pdfium ignores a failed write in its final flush, so
// its own result can report success for a copy the host refused.
struct Output {
  FPDF_FILEWRITE write;
  int32_t status;
};

int WriteBlock(FPDF_FILEWRITE* write, const void* data, unsigned long size) {
  auto* output = reinterpret_cast<Output*>(write);
  if (output->status == 0) {
    output->status = host_copy_write(data, size);
  }
  return output->status == 0;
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

// Opens the `len` bytes at `bytes`, taking ownership of that malloc'd buffer, with `password`, a
// NUL-terminated string or null.
// Returns a document handle, or 0 with the reason in pw_last_error().
static int32_t Open(unsigned char* bytes, uint32_t len, const char* password) {
  auto* document = static_cast<Document*>(calloc(1, sizeof(Document)));
  if (!document) {
    free(bytes);
    return 0;
  }
  document->bytes = bytes;
  document->doc = FPDF_LoadMemDocument64(bytes, len, password);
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

// Opens the `len` bytes at `bytes`, taking ownership of that malloc'd buffer.
// Returns a document handle, or 0 with the reason in pw_last_error().
PW_EXPORT("pw_open") int32_t pw_open(unsigned char* bytes, uint32_t len) {
  return Open(bytes, len, nullptr);
}

// As pw_open, for an encrypted document: `password`, a NUL-terminated string the caller keeps,
// may be its user or its owner password, and a document that is not encrypted ignores it.
PW_EXPORT("pw_open_password")
int32_t pw_open_password(unsigned char* bytes, uint32_t len, const char* password) {
  return Open(bytes, len, password);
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
// It is what FPDFText_GetBoundedText returns, with the characters NextChar reads: those that
// overlap the box, with a line break where others on another line, such as the ones pdfium
// generates, were left out between them, and a space where a space was.
// Fails with PW_ERR_TEXT_TOO_LONG, before it allocates the text, when the page has more than
// `max_chars` characters.
PW_EXPORT("pw_page_text")
int32_t pw_page_text(int32_t handle, int32_t index, int32_t max_chars, uint32_t* out) {
  FPDF_PAGE page = LoadPage(AsDocument(handle), index);
  if (!page) {
    return PW_ERR_PAGE;
  }
  int32_t result = 0;
  FPDF_TEXTPAGE text = FPDFText_LoadPage(page);
  int count = text ? FPDFText_CountChars(text) : -1;
  FS_RECTF box;
  if (count < 0) {
    result = PW_ERR_TEXT;
  } else if (count > max_chars) {
    result = PW_ERR_TEXT_TOO_LONG;
  } else if (!FPDF_GetPageBoundingBox(page, &box)) {
    result = PW_ERR_TEXT;
  } else {
    // Each character adds at most two units: its own, or the line break it is left out for.
    auto* buffer =
        static_cast<unsigned short*>(calloc(count > 0 ? count : 1, 2 * sizeof(unsigned short)));
    if (!buffer) {
      result = PW_ERR_ALLOC;
    } else {
      uint32_t units = 0;
      double line = 0;
      bool after_shown = false;
      bool after_left_out = false;
      for (int i = 0; i < count;) {
        double x = 0, y = 0;
        FPDFText_GetCharOrigin(text, i, &x, &y);
        const PageChar c = NextChar(text, count, &i);
        if (std::max(c.left, box.left) < std::min(c.right, box.right) &&
            std::max(c.bottom, box.bottom) < std::min(c.top, box.top)) {
          if (after_left_out && y != line) {
            line = y;
            if (units > 0) {
              buffer[units++] = '\r';
              buffer[units++] = '\n';
            }
          }
          after_shown = true;
          after_left_out = false;
          if (c.unicode != 0) {
            units += WriteUtf16(c.unicode, buffer + units);
          }
        } else if (c.unicode == ' ') {
          if (after_shown) {
            buffer[units++] = ' ';
            after_shown = false;
          }
        } else {
          after_shown = false;
          after_left_out = true;
        }
      }
      out[0] = static_cast<uint32_t>(reinterpret_cast<uintptr_t>(buffer));
      out[1] = units;
    }
  }
  if (text) {
    FPDFText_ClosePage(text);
  }
  return result;
}

// Every character of the page, in pdfium's text order, as the PageChar records NextChar reads: its
// Unicode value, U+0002 for a hyphen at a line end, and its tight box in page coordinates
// (FPDFText_GetCharBox).
// Writes a malloc'd array to `out[0]` and its length to `out[1]`.
// Fails with PW_ERR_TEXT_TOO_LONG, before it allocates the array, when the page has more than
// `max_chars` characters.
PW_EXPORT("pw_page_chars")
int32_t pw_page_chars(int32_t handle, int32_t index, int32_t max_chars, uint32_t* out) {
  FPDF_PAGE page = LoadPage(AsDocument(handle), index);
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
      uint32_t written = 0;
      for (int i = 0; i < count;) {
        chars[written++] = NextChar(text, count, &i);
      }
      out[0] = static_cast<uint32_t>(reinterpret_cast<uintptr_t>(chars));
      out[1] = written;
    }
  }
  if (text) {
    FPDFText_ClosePage(text);
  }
  return result;
}

// The page's text runs, in pdfium's order: each stretch of consecutive characters that one text
// object, such as one Tj, drew, with the box around them.
// The box is the one FPDFText_CountRects makes, which leaves out characters whose own box is
// narrower or shorter than 0.01 points, such as the spaces and line breaks pdfium generates.
// A run's text has those too when its object drew them, and the spaces that follow it on
// its line.
// Writes a malloc'd buffer to `out[0]`, holding `out[1]` PageSegment records followed by their
// texts, `out[2]` UTF-16 units in all.
// Fails with PW_ERR_TEXT_TOO_LONG, before it allocates the buffer, when the page has more than
// `max_chars` characters.
PW_EXPORT("pw_page_segments")
int32_t pw_page_segments(int32_t handle, int32_t index, int32_t max_chars, uint32_t* out) {
  FPDF_PAGE page = LoadPage(AsDocument(handle), index);
  if (!page) {
    return PW_ERR_PAGE;
  }
  int32_t result = 0;
  FPDF_TEXTPAGE text = FPDFText_LoadPage(page);
  int chars = text ? FPDFText_CountChars(text) : -1;
  if (chars < 0) {
    result = PW_ERR_TEXT;
  } else if (chars > max_chars) {
    result = PW_ERR_TEXT_TOO_LONG;
  } else {
    // Room for one run and two UTF-16 units per character, which is the most a page can have.
    auto* segments = static_cast<PageSegment*>(
        calloc(chars > 0 ? chars : 1, sizeof(PageSegment) + 2 * sizeof(unsigned short)));
    if (!segments) {
      result = PW_ERR_ALLOC;
    } else {
      auto* texts = reinterpret_cast<unsigned short*>(segments + chars);
      int count = 0;
      uint32_t units = 0;
      FPDF_PAGEOBJECT object = nullptr;
      for (int i = 0; i < chars;) {
        FPDF_PAGEOBJECT drawn_by = FPDFText_GetTextObject(text, i);
        const PageChar c = NextChar(text, chars, &i);
        if (c.right - c.left >= 0.01f && c.top - c.bottom >= 0.01f) {
          if (count == 0 || drawn_by != object) {
            object = drawn_by;
            segments[count++] = {c.left, c.bottom, c.right, c.top, 0};
          } else {
            PageSegment& run = segments[count - 1];
            run.left = std::min(run.left, c.left);
            run.bottom = std::min(run.bottom, c.bottom);
            run.right = std::max(run.right, c.right);
            run.top = std::max(run.top, c.top);
          }
        } else if (c.unicode == '\r' || c.unicode == '\n') {
          object = nullptr;  // The line is over, so what follows without a box belongs to no run.
          continue;
        } else if (drawn_by != object && (c.unicode != ' ' || !object)) {
          continue;
        }
        if (count > 0 && c.unicode != 0) {
          const uint32_t written = WriteUtf16(c.unicode, texts + units);
          units += written;
          segments[count - 1].units += written;
        }
      }
      memmove(segments + count, texts, units * sizeof(unsigned short));
      out[0] = static_cast<uint32_t>(reinterpret_cast<uintptr_t>(segments));
      out[1] = static_cast<uint32_t>(count);
      out[2] = units;
    }
  }
  if (text) {
    FPDFText_ClosePage(text);
  }
  return result;
}

// Writes the page's visible box in page coordinates, its crop box intersected with its media
// box with inherited boxes resolved (FPDF_GetPageBoundingBox), to `out[0..4]` as left, bottom,
// right, top, and its intrinsic clockwise rotation in quarter turns (FPDFPage_GetRotation) to
// `out[4]`, as an int32.
PW_EXPORT("pw_page_geometry") int32_t pw_page_geometry(int32_t handle, int32_t index, float* out) {
  FPDF_PAGE page = LoadPage(AsDocument(handle), index);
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
    int32_t turns = rotation;
    memcpy(&out[4], &turns, sizeof(turns));
    result = 0;
  }
  return result;
}

// Copies `count` pages from `start` into a new document and saves it as a PDF, which it streams
// to the host through pdfium_host.copy_write.
// Fails with PW_ERR_PAGE when the range is empty or past the last page, and with
// PW_ERR_TOO_LARGE as soon as the host refuses the PDF's size.
PW_EXPORT("pw_copy_pages") int32_t pw_copy_pages(int32_t handle, int32_t start, int32_t count) {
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
  bool imported = FPDF_ImportPagesByIndex(copy, source, indices, count, 0);
  free(indices);
  // Flags 0 saves the whole document, as pdfium-render's save_to_bytes does.
  bool saved = imported && FPDF_SaveAsCopy(copy, &output.write, 0);
  FPDF_CloseDocument(copy);
  if (output.status == PW_COPY_TOO_LARGE) {
    return PW_ERR_TOO_LARGE;
  }
  if (output.status == PW_COPY_NO_MEMORY) {
    return PW_ERR_ALLOC;
  }
  return output.status == 0 && saved ? 0 : PW_ERR_COPY;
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
  FPDF_PAGE page = LoadPage(document, index);
  if (!page) {
    return PW_ERR_PAGE;
  }
  FPDF_BITMAP bitmap = FPDFBitmap_CreateEx(width, height, FPDFBitmap_BGRA, nullptr, 0);
  if (!bitmap) {
    return PW_ERR_ALLOC;
  }
  FPDFBitmap_FillRect(bitmap, 0, 0, width, height, 0xFFFFFFFF);
  const int flags = FPDF_ANNOT | FPDF_REVERSE_BYTE_ORDER;
  FPDF_RenderPageBitmap(bitmap, page, 0, 0, width, height, 0, flags);
  if (document->form) {
    FPDF_FFLDraw(document->form, bitmap, page, 0, 0, width, height, 0, flags);
  }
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
