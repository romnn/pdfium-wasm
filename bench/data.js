window.BENCHMARK_DATA = {
  "lastUpdate": 1798503528288,
  "repoUrl": "https://github.com/romnn/pdfium-wasm",
  "entries": {
    "pdfium-wasm": [
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18f7d03403955fc5bce4950abd21ad988c0b02bd",
          "message": "docs(readme): show measured performance and retire the spike report (#4)\n\n* docs(readme): show measured performance and retire the spike report\n\nThe README's performance numbers now come from one table that `task bench:readme` writes from an\nidle run: wall time per request and peak RSS for native pdfium and pdfium-wasm, plus engine\nstart-up, with the machine, load and commit in its caption. Claims that only the spike measured\nare gone, and REPORT.md is retired; the ADRs link to its last version.\n\n* docs(readme): scope the performance claims to what the benchmark measures\n\n* docs(readme): fit the performance table to narrow screens and tighten two claims\n\n* fix(bench): commit the NACA page instead of fetching it from NASA\n\n* docs(readme): group the performance table's columns under shared headers\n\n* docs(readme): fill the performance table from an idle run",
          "timestamp": "2026-12-08T04:49:40+01:00",
          "tree_id": "b8fc510146066efbb096e3c50b643dacb2911855",
          "url": "https://github.com/romnn/pdfium-wasm/commit/18f7d03403955fc5bce4950abd21ad988c0b02bd"
        },
        "date": 1796702179641,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1097.7,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 3 compiles; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.358,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5432284,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.88,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 31.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 12326812,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.248,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16460473,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.421,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 43.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 43329792,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.223,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 21.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120219838,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 18.409,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 34.7,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 228822379,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 28.41,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 72.991,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 66.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1104894166,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 39.549,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666384875,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 55.662,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 48.6,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1096298568,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "romnn",
            "username": "romnn"
          },
          "committer": {
            "email": "roman.dahm@gmx.de",
            "name": "romnn",
            "username": "romnn"
          },
          "distinct": true,
          "id": "e1d0fe6d99a920296f40f517aecaf9f0d86adb2d",
          "message": "Bump version: 0.0.0 → 0.1.0",
          "timestamp": "2026-12-08T16:44:13+01:00",
          "tree_id": "633d49c8b1d80ac72913863fd9900b8b43d33e85",
          "url": "https://github.com/romnn/pdfium-wasm/commit/e1d0fe6d99a920296f40f517aecaf9f0d86adb2d"
        },
        "date": 1796745088056,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1633.3,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 3 compiles; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.517,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.547,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 31.6,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 12326812,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.389,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 8.235,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 43.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 43329996,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 13.509,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 21.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 26.824,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 34.5,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 228822377,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 41.183,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 105.157,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 66,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1104894166,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 53.26,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 77.922,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 48.7,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1096298568,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb29ce33ba45e8e07efdb774e4218635d9b47732",
          "message": "docs(readme): link the benchmark dashboard from the header (#6)",
          "timestamp": "2026-12-08T17:16:10+01:00",
          "tree_id": "0931c1ecb2bff7c3e397de6bd241a48cc9daccaa",
          "url": "https://github.com/romnn/pdfium-wasm/commit/cb29ce33ba45e8e07efdb774e4218635d9b47732"
        },
        "date": 1796746971650,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1312.2,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 3 compiles; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.395,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.053,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 31.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 12326812,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.372,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 6.189,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 43.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 43329792,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 11.204,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 21.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 20.374,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 34.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 228822377,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 31.723,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 80.219,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 66.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1104894166,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 39.61,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 32.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 58.71,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 48.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1096298787,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ad9a78aa6e28ed508ee805e266e616e824fa890",
          "message": "ci(lint): gate dependency ages with cooldown check (#11)\n\n* ci(lint): gate dependency ages with cooldown check\n\n* fix(deps): lock only releases older than the cooldown",
          "timestamp": "2026-12-09T00:32:13+01:00",
          "tree_id": "b537751f52ca1d42bff3a16a96f28bf9cf5b864f",
          "url": "https://github.com/romnn/pdfium-wasm/commit/2ad9a78aa6e28ed508ee805e266e616e824fa890"
        },
        "date": 1796773193298,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1599.4,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 3 compiles; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.47,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.214,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 12326812,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.842,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 7.816,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 43.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 43329792,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 13.458,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 24.935,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 34.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 228822631,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 40.467,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 97.818,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 66.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1104894384,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 49.179,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 72.119,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 48.7,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1096298544,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c3e582fa9caa3624ae0a621d869a4388188ef73",
          "message": "feat(runtime): let callers read whether a CancelToken was cancelled (#12)\n\nCancelToken::is_cancelled is public, so a job that uses the token as its only\ncancellation flag can read it between calls. The flag now stores with Release\nand loads with Acquire, so a reader that sees the cancellation also sees what\nthe cancelling thread wrote before it.",
          "timestamp": "2026-12-09T00:46:20+01:00",
          "tree_id": "487a4442a35b42bfea36cf702bfa6b9501fcb943",
          "url": "https://github.com/romnn/pdfium-wasm/commit/6c3e582fa9caa3624ae0a621d869a4388188ef73"
        },
        "date": 1796773803496,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1103.7,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 3 compiles; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.354,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5432284,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.886,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 31.7,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 12326829,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.21,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16460473,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.279,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 43.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 43329792,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.127,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120219838,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 18.069,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 34.7,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 228822430,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 27.754,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 69.216,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 66.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1104894178,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 38.543,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666384875,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 53.895,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 48.5,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1096298544,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae173a41333c91f6c0bad3a5eb4e03dc29a2cfad",
          "message": "feat(runtime): make wasmtime's compiled-module cache an optional feature (#13)\n\n* feat(runtime): make wasmtime's compiled-module cache an optional feature\n\nThe default cache feature enables wasmtime's cache, which links Zstandard.\nWithout it, SandboxBuilder::cache does not exist and every Sandbox compiles\nthe module. ADR 4 records the change to decision 2.\n\n* docs: scope the uncached startup cost to release builds and name the whole break",
          "timestamp": "2026-12-09T01:01:19+01:00",
          "tree_id": "800963f3f2ee61ab2e6271924aeda5c3eb950293",
          "url": "https://github.com/romnn/pdfium-wasm/commit/ae173a41333c91f6c0bad3a5eb4e03dc29a2cfad"
        },
        "date": 1796774726124,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1100.3,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 3 compiles; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.354,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5432284,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.858,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 32.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 12326812,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.232,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16460473,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.36,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 43.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 43329792,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.151,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120219838,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 18.119,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 34.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 228822413,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 27.816,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 69.517,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 66.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1104894178,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 24.94,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 38.666,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666384875,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 53.966,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 48.6,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1096298957,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 22.83,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e3de5d93992ccc11ed2b4ed926fe23c8cd9ff045",
          "message": "feat(runtime): add character boxes, page geometry and page-range copies (#14)\n\n* feat(runtime): add character boxes, page geometry and page-range copies\n\nThree exports and the Document methods over them, each bounded like the\nexisting calls:\n\n- pw_page_chars / Document::page_chars: every character's Unicode value and\n  tight box in page coordinates, in one call, with a character limit.\n- pw_page_geometry / Document::page_geometry: the visible box, with inherited\n  crop and media boxes resolved, and the intrinsic rotation.\n- pw_copy_pages / Document::copy_pages: a page range imported into a new\n  document and saved to guest memory, failing as soon as it grows past a byte\n  limit.\n\nThe module grows from 3.8 MB to 5.1 MB, since saving links pdfium's writer.\n\n* build(module): patch out pdfium's font subsetter, which saving linked\n\nFPDF_SaveAsCopy runs CPDF_Creator, whose WriteNewObjs subsets fonts added\nthrough the edit API when FPDF_SUBSET_NEW_FONTS is passed. The flag is read at\nrun time, so the linker kept HarfBuzz's subsetter: 1.3 MB of the module. The\nshim adds no fonts and passes no flags, so the patch drops the call, and the\nmodule goes back from 5.1 MB to 3.8 MB.\n\n* fix(runtime): stream page copies to the host instead of a guest buffer\n\npw_copy_pages saved into a malloc'd buffer that doubled with realloc, so the\nold and new blocks were live together and a large copy could run out of the\nmemory cap where native pdfium succeeds, poisoning the document. pdfium now\nwrites each block through the new pdfium_host.copy_write import, which appends\nto a host buffer that never grows past max_bytes.\n\nAlso writes the rotation as an int32, corrects the page_chars docs on what the\ncharacter limit bounds, documents an empty visible box, names the new exports\nand import in the changelog, and updates ADR 1's host-copy bounds.\n\n* test(runtime): pin that a copy needs the same guest memory whatever its limit\n\nAlso documents every answer of the copy_write import in MODULE's docs.",
          "timestamp": "2026-12-09T01:24:52+01:00",
          "tree_id": "99cf0da99a5ced746b6c1aada62cd2b0596b57bc",
          "url": "https://github.com/romnn/pdfium-wasm/commit/e3de5d93992ccc11ed2b4ed926fe23c8cd9ff045"
        },
        "date": 1796776101011,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1843,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 3 compiles; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.533,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.502,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 32.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 12324533,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 22.89,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.512,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 8.68,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 44,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 43329840,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 22.89,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 13.961,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 21.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 27.248,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 34.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 228803689,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 43.052,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 108.58,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 66.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1104899176,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 55.571,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 79.081,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 48.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1096124555,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 22.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bbaff3120dc00089305d6f8e30c1614cbb4def1",
          "message": "build(module): build pdfium with LTO and link at -O3 (#16)\n\n* build(module): build pdfium with LTO and link at -O3\n\nLLVM now optimizes across pdfium's libraries, and Emscripten runs wasm-opt at\n-O3. Text extraction takes 13-17% less time and small renders about 20% less,\nfor a module 6.7% larger (4.1 MB). ADR 5 records the measurements and the\noptions that were tried and rejected.\n\n* docs(readme): measure the LTO module",
          "timestamp": "2026-12-09T01:55:26+01:00",
          "tree_id": "0f5a1bafe76370acf30129f02fba93615803eb34",
          "url": "https://github.com/romnn/pdfium-wasm/commit/7bbaff3120dc00089305d6f8e30c1614cbb4def1"
        },
        "date": 1796777913876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1512.9,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 3 compiles; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.375,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.972,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 33.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10706975,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 1.698,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 6.301,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 44.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39801535,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.446,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 18.359,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191033968,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 33.858,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 87.007,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113505308,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 44.817,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 64.093,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109019475,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "romnn",
            "username": "romnn"
          },
          "committer": {
            "email": "roman.dahm@gmx.de",
            "name": "romnn",
            "username": "romnn"
          },
          "distinct": true,
          "id": "cb22f9cd05e92b584701658197574df666bc0b7d",
          "message": "Bump version: 0.1.0 → 0.2.0",
          "timestamp": "2026-12-09T01:57:26+01:00",
          "tree_id": "0e97c0669992d207c075a76033fc8fdad7a3a0c1",
          "url": "https://github.com/romnn/pdfium-wasm/commit/cb22f9cd05e92b584701658197574df666bc0b7d"
        },
        "date": 1796778176184,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1276.1,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 3 compiles; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.356,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5432284,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.783,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 33.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10706975,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.251,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16460473,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.095,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39801324,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.175,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120219838,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 16.428,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191033985,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 28.72,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 71.851,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113504894,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 39.788,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666384875,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 56.435,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109019475,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dea1e12c810196b418bb081b670d929639c62dbe",
          "message": "feat(runtime): map page coordinates onto the shown page (#19)\n\n* feat(runtime): map page coordinates onto the shown page\n\nPageGeometry::normalized_point and normalized_rect crop a point or box to the\nvisible box, turn it with the page and normalize it to the shown page, from its\ntop-left corner with y growing downward, as a render's pixels run. Both return\nNone for a geometry that shows nothing, such as the all-zero box of a crop box\nthat misses the media box, so no caller divides by zero. The geometry types\nmove to runtime/geometry.rs, and geometry.pdf gains a page per quarter turn.\n\n* fix(runtime): treat a visible box of unbounded size as showing nothing\n\nA box with finite edges but an infinite width or height mapped every point to\nabout (0, 0); is_proper now checks the width and height too. The quarter-turn\nunit test maps an off-centre point, which tells each turn from a mirror, and\nthe ink-box test helper loses its redundant flag and conversion.",
          "timestamp": "2026-12-09T02:41:38+01:00",
          "tree_id": "9409811394da130cf1b9dad0b45ef0be9fdcd338",
          "url": "https://github.com/romnn/pdfium-wasm/commit/dea1e12c810196b418bb081b670d929639c62dbe"
        },
        "date": 1796780700869,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1414.5,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 3 compiles; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.376,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.971,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10706975,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 1.785,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 6.708,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 44.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39801324,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.556,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 18.684,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191033984,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 34.884,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 88.592,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113505098,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 45.683,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 65.067,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109019697,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df9c248ef15cc4fdd6718b97f4e8e6a8daa8fab7",
          "message": "feat(runtime): group a page's characters into words (#20)\n\n* feat(runtime): group a page's characters into words\n\nDocument::page_words groups page_chars into words, each with the union of its\nglyph boxes: whitespace and invalid code points end a word, a character\nwithout a box adds text but not box, a word without any box is left out, and\na raised or lowered marker that is noticeably smaller than its predecessor,\nsuch as a footnote number, starts a word of its own, with pdfium-embed's\nthresholds.\n\n* test(runtime): pin each condition of the marker rule\n\nOne glyph per condition misses only that one, and two cases pin which glyph a\nmarker is measured against, so dropping or loosening any part of the rule\nfails a test.",
          "timestamp": "2026-12-09T02:53:17+01:00",
          "tree_id": "7a8793269b9be51af35b6226a52ad0ff9016ff94",
          "url": "https://github.com/romnn/pdfium-wasm/commit/df9c248ef15cc4fdd6718b97f4e8e6a8daa8fab7"
        },
        "date": 1796781387251,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1483.4,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 3 compiles; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.392,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.893,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 33.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10706975,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.338,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.664,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 44.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39801324,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 11.128,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 17.964,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191033984,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 31.074,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 75.372,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113504910,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 39.03,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 57.626,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109019475,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "385c2beb4d63c9dc74fe1e7685dd697fdbccff53",
          "message": "feat(runtime): give PageRect width, height, union, expand and overlap helpers (#25)\n\nPageRect gains pdfium-embed's Rect helpers: width and height clamped at 0,\ndoes_overlap for a shared area, union and expand. page_words and the render\ntest use union in place of their own copies.",
          "timestamp": "2026-12-09T03:07:13+01:00",
          "tree_id": "fcce3b63caa231298149ab20d5bd4ae2d2f3f4e8",
          "url": "https://github.com/romnn/pdfium-wasm/commit/385c2beb4d63c9dc74fe1e7685dd697fdbccff53"
        },
        "date": 1796782225253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1369.5,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 3 compiles; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.373,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.959,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10707192,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 1.71,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 6.377,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39801324,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.21,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.468,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 21.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 18.438,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191033984,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 34.018,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 87.126,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113505116,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 45.2,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 64.365,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 50,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109019538,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ac349e077a2638b1e3a92ca065298b706cb445f",
          "message": "feat(runtime): return a page's text runs (#24)\n\n* feat(runtime): return a page's text runs\n\nDocument::page_text_segments returns pdfium's text runs, the rectangles it\nmerges a line's characters of one font into (FPDFText_CountRects,\nFPDFText_GetRect), each with the text inside it (FPDFText_GetBoundedText), as\npdfium-render's text segments. One call to the new pw_page_segments export\nreturns every run, bounded by max_chars before anything is allocated.\n\n* fix(runtime): keep the text-run buffer within 32 bits and stop counting at the limit\n\nOn wasm32 the buffer size wrapped once the runs' texts passed 2^32 bytes, which\nmax_chars = usize::MAX allowed, and the second pass then wrote past a small\nblock. The size is now checked against SIZE_MAX, and the first pass stops as\nsoon as the texts pass 4 * max_chars + 2 units, so a page of overlapping runs\nfails fast instead of running into the deadline.\n\nThe docs say what a run is: one text object's consecutive characters, not a\nline in one font. They also say that overlapping runs can exceed the limit on a\npage with fewer characters. Tests pin a run's box to its glyphs' boxes, two Tj\non one line as two runs, and the overlap limit. RECORD_BYTES is documented as\nevery record's shape, and the export list is wrapped again.",
          "timestamp": "2026-12-09T03:26:20+01:00",
          "tree_id": "1fc0bbaf33dbd09f31f93de0570c29f6d764d05e",
          "url": "https://github.com/romnn/pdfium-wasm/commit/6ac349e077a2638b1e3a92ca065298b706cb445f"
        },
        "date": 1796783393505,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1274.2,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 3 compiles; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.355,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5432284,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.762,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10710040,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.243,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16460473,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.022,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39804247,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.191,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120219838,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 16.362,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191037312,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 28.708,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 70.911,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113507825,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 39.211,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666384875,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 55.621,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022402,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6f939a22833023b69c938bfbe5150626caa3db5b",
          "message": "feat(runtime): open a document with a password (#26)\n\n* feat(runtime): open a document with a password\n\nSandbox::open_with_password opens an encrypted PDF with its user or owner\npassword through a new pw_open_password export, beside the unchanged pw_open.\nA document that is not encrypted ignores the password, and a wrong one, or one\nwith a NUL that pdfium would cut short, fails with Error::Password.\n\n* fix(runtime): document how open_with_password fails, drop a redundant free\n\nA wrong password fails even on a PDF whose empty user password Sandbox::open\nuses, and a password with a NUL always fails; the docs now say both, and the\ntest pins the first. The password's failed allocation poisons the instance,\nwhich frees the document's buffer with it, so the explicit free goes.",
          "timestamp": "2026-12-09T03:38:57+01:00",
          "tree_id": "bd13b2be93236fa6bff0904198bb3b3694d26f4a",
          "url": "https://github.com/romnn/pdfium-wasm/commit/6f939a22833023b69c938bfbe5150626caa3db5b"
        },
        "date": 1796784113894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1467.8,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 3 compiles; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.287,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.75,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 33.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10713105,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 1.473,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 6.11,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39807175,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 8.955,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 15.047,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191040631,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 25.509,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 70.156,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113511184,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 37.795,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 49.303,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022033,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "romnn",
            "username": "romnn"
          },
          "committer": {
            "email": "roman.dahm@gmx.de",
            "name": "romnn",
            "username": "romnn"
          },
          "distinct": true,
          "id": "2c3b021ac6c0d7997f7abccc7ff38f0f640b1b8c",
          "message": "Bump version: 0.2.0 → 0.2.1",
          "timestamp": "2026-12-09T03:39:36+01:00",
          "tree_id": "d5a2ed1e5d45b8e2e18816bc764de1757bb8bacb",
          "url": "https://github.com/romnn/pdfium-wasm/commit/2c3b021ac6c0d7997f7abccc7ff38f0f640b1b8c"
        },
        "date": 1796784365235,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1285.4,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 3 compiles; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.358,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5432284,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.767,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 33.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10713122,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.282,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16460473,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.106,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39807175,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.251,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120219838,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 16.602,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191040637,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 29.137,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 73.077,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113510960,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 40.099,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666384875,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 58.46,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022226,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38e69a4fbf86cf248977a44330fcf73f7556b728",
          "message": "ci(bench): deploy the dashboard with benchtrail v0.5.3 (#28)\n\nv0.5.3 retries a Pages deploy that cannot find its artifact yet, which failed\nabout a third of the dashboard deploys, and names the artifact per run attempt\nso a deploy that still fails can be re-run.",
          "timestamp": "2026-12-09T03:57:25+01:00",
          "tree_id": "9d23f983d86a7b9cbffc990ee56e85e0a512f8ec",
          "url": "https://github.com/romnn/pdfium-wasm/commit/38e69a4fbf86cf248977a44330fcf73f7556b728"
        },
        "date": 1796785284902,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1249.1,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 3 compiles; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.355,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5432284,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.872,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10713105,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.205,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16460473,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 4.986,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39807175,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.163,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120219838,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 16.225,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191040637,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 27.798,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 68.105,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113510738,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 38.648,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666384875,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 56.203,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6975P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6975P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 50,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022017,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b23c8cd6ae5a07c96de59563e8912be514ecbda",
          "message": "ci(bench): count only stable metrics towards the dashboard's verdicts (#33)\n\nbenchtrail v0.5.4 leaves metrics marked unstable out of the change trail, the\nChanges list and the Movers table, and v0.5.5 tells split series apart by\ntheir CPU, keeps sub-threshold jitter flat in sparklines and stops repeating a\nunit in chart headings. Wall time, RSS and peak heap vary between runs with no\ncode change, so they are marked unstable and keep only their charts;\ninstructions and guest memory, which repeat exactly, decide the verdicts.",
          "timestamp": "2026-12-09T04:57:14+01:00",
          "tree_id": "43a4aa4003ec207f183922a5560a6c866c2907c2",
          "url": "https://github.com/romnn/pdfium-wasm/commit/7b23c8cd6ae5a07c96de59563e8912be514ecbda"
        },
        "date": 1796788843861,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1965.2,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 3 compiles; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.511,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.219,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10713121,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.23,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 7.335,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39807175,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 13.315,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 21.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 22.756,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191040637,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 39.929,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 104.554,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113510738,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 52.098,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 78.5,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 50,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022017,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b3a91b1c404db9d908cbd86c55de775ef0873d1",
          "message": "feat(runtime): limit how long a single call may take (#34)\n\n* feat(runtime): limit how long a single call may take\n\nLimits::call_timeout bounds one call, such as opening the document or rendering\na page, beside the document's timeout. Each call's deadline starts when the\ncall does, so the time between calls is free, and the epoch callback stops a\ncall at whichever deadline comes first. A call past its own fails with\nError::Timeout and poisons the document, as the document's limit does.\n\n* fix(runtime): report a call past its own deadline as Error::CallTimeout\n\nA page loop needs to tell a call that hung, after which reopening the document\ncan skip the page, from a document out of time, after which it should stop;\nwith one error, reopening on every timeout gave each reopen a fresh document\nbudget. The document's deadline is checked first, so a document out of time\nreports Timeout. The call_timeout docs also say which methods are two calls\ninto pdfium: opening a document and rendering a page.",
          "timestamp": "2026-12-09T05:09:04+01:00",
          "tree_id": "32d967dc65e65f8e2e155f708e1e991e5a1f38ac",
          "url": "https://github.com/romnn/pdfium-wasm/commit/5b3a91b1c404db9d908cbd86c55de775ef0873d1"
        },
        "date": 1796789546932,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1820,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 3 compiles; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.512,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.241,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10713186,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.213,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 7.428,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39807539,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 13.308,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 21.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 22.48,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191041043,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 39.909,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 104.223,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113510983,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 52.109,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 78.488,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022142,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "331adb3a8771ee3759cf524df011484a7dc7081a",
          "message": "feat(runtime): bound how many documents a sandbox runs at once (#35)\n\n* feat(runtime): bound how many documents a sandbox runs at once\n\nSandboxBuilder::max_open_documents makes Sandbox::open wait while that many of\nthe sandbox's documents are open; a document gives its place back when it is\ndropped, after its instance. With each document's memory cap, that bounds the\nmemory all documents take. The wait counts against the document's timeout and\nends on its cancel token, so an open never waits forever.\n\n* fix(runtime): start a document's clock once it has its place\n\nWaiting for a place counted against the document's timeout, so under load a\nqueued document lost part of its time and a large, valid PDF timed out like a\nhostile one. The clock now starts when the document gets its place, as with\nthe semaphore this replaces, and only its cancel token ends the wait. The wait\nchecks the token every 50 ms instead of 10, and the docs say what bounds the\ndocuments' memory. Tests cover the waited-past timeout and a failed open giving\nits place back.",
          "timestamp": "2026-12-09T05:32:39+01:00",
          "tree_id": "da12b752de59cc46e2dc57d21fa843bec2fb1fe1",
          "url": "https://github.com/romnn/pdfium-wasm/commit/331adb3a8771ee3759cf524df011484a7dc7081a"
        },
        "date": 1796790937439,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1523.2,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 3 compiles; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.339,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.78,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10713233,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.229,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.081,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39807366,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 9.707,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120422682,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 15.882,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191040846,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 28.413,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931212,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 71.871,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113511214,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 38.511,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 56.634,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon 6973P-C\"}},\"text\":\"median of 10 batches; Intel(R) Xeon(R) 6973P-C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 50,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022208,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1adc758a25b658ea2006c965eec6c4b6cb08aae",
          "message": "feat(runtime): report whether a sandbox caches compiled code (#36)\n\n* feat(runtime): report whether a sandbox caches compiled code\n\nSandboxBuilder::build dropped the error when wasmtime's default cache could not\nbe set up, such as on a read-only root filesystem, so every process compiled\nthe module and nothing said so. Sandbox::cache_status now reports the cache\ndirectory, Off for cache(None), or why the default cache is unavailable.\n\n* fix(runtime): say what CacheStatus::On does not check\n\nwasmtime checks only that the cache directory exists, so On can name one it\ncannot write to: the sandbox then reads what is cached but caches nothing new.\nThe docs say so, the README qualifies its XDG_CACHE_HOME advice to Linux, a\nlink that broke without the cache feature is plain text, and the cache test\ncleans up as best effort, since wasmtime's cache worker may still be writing.\n\n* docs: say what an unwritable cache directory costs\n\nA directory wasmtime cannot write to still serves what is cached, so it only\nstops new code from being cached; and the unit test's temp file no longer\nshares its name with the smoke test's cache directory.",
          "timestamp": "2026-12-09T05:51:57+01:00",
          "tree_id": "b2740b54d5f5ba053dd0cf4a1783eb59c9fb004d",
          "url": "https://github.com/romnn/pdfium-wasm/commit/c1adc758a25b658ea2006c965eec6c4b6cb08aae"
        },
        "date": 1796792130143,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1865.4,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 3 compiles; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.401,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.111,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10713219,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 1.964,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 7.439,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39807369,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 11.75,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120422682,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 20.723,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191040866,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 38.202,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931212,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 96.961,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113511412,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 50.257,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 71.605,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022187,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "romnn",
            "username": "romnn"
          },
          "committer": {
            "email": "roman.dahm@gmx.de",
            "name": "romnn",
            "username": "romnn"
          },
          "distinct": true,
          "id": "836d44e678d9980b7a94aca54be6de5719747814",
          "message": "Bump version: 0.2.1 → 0.3.0",
          "timestamp": "2026-12-09T05:52:38+01:00",
          "tree_id": "58980fc897b324f67cf10b833faeba2c24d4c0ad",
          "url": "https://github.com/romnn/pdfium-wasm/commit/836d44e678d9980b7a94aca54be6de5719747814"
        },
        "date": 1796792352380,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1630,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 3 compiles; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.374,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.028,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10713219,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 1.823,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 7.072,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39807572,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.646,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120422682,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 18.889,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191040849,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 35.238,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931212,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 88.846,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113510998,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 46.042,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 65.201,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022187,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc8c00cd19c88212438f550e440c3c53ce1ac069",
          "message": "chore: lint with the shared ast-grep rules and upgrade tools and dependencies (#37)\n\n* ci: lint with the shared ast-grep rules and sync the CI tooling\n\nAdds ast-grep and the shared rust rule pack through mise, the lint:ast and\nast-grep:shared:check tasks, and runs both in the lint job. Tests on Windows\nkeep temporary files on the runner's work disk, clean refuses arguments,\nthe bench crate takes pdfium-wasm from the workspace dependencies, and the\nREADME shows the docs.rs and crates.io badges.\n\n* refactor: fix the shared ast-grep rules' findings\n\nThe sandbox's slot count uses parking_lot's non-poisoning lock, the shared\ntest fixture asserts instead of returning ensure! errors, the tests end a\nvalue's life with a scope rather than drop, and the hand-built PDF's\nmulti-line strings use formatdoc!.\n\n* chore(mise): upgrade the locked tools\n\ncooldown 0.1.5, cargo-nextest 0.9.154 and cargo-zigbuild 0.25.0.\n\n* chore(deps): upgrade the dependencies within the cooldown\n\nSemver-compatible lockfile updates only; wasmtime 51.0.2, indoc 2.0.9 and\nserde_json 1.0.157 are still inside the 14-day cooldown.",
          "timestamp": "2026-12-18T02:09:13+01:00",
          "tree_id": "cd74e57ad72df10e1370c4f01603965bf4c1e1b4",
          "url": "https://github.com/romnn/pdfium-wasm/commit/fc8c00cd19c88212438f550e440c3c53ce1ac069"
        },
        "date": 1797556533175,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1443.7,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 3 compiles; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.392,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.909,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 33.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10713229,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.343,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.721,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39807379,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 11.122,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120422682,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 18.137,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 191040855,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 31.183,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931212,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 76.442,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1113511219,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 39.212,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 59.883,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109022186,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53683b5f412e414a332a2fbc9e9120d7d670ab69",
          "message": "chore(cooldown): quarantine new releases for 7 days instead of 14 (#38)\n\n* chore(cooldown): quarantine new releases for 7 days instead of 14\n\n* chore(deps): upgrade dependencies within the 7-day cooldown",
          "timestamp": "2026-12-19T05:33:34+01:00",
          "tree_id": "aec9bbf3fbb6c55d08597f6b6ee2b961dbcf86d5",
          "url": "https://github.com/romnn/pdfium-wasm/commit/53683b5f412e414a332a2fbc9e9120d7d670ab69"
        },
        "date": 1797655248113,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1741.5,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 3 compiles; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.472,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.064,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 33.7,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10790838,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.704,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 6.611,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39810069,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.23,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 13.288,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 21.782,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 192567017,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.34,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 37.714,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 93.923,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1105989702,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.34,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 47.608,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 71.13,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"Xeon Platinum 8573C\"}},\"text\":\"median of 10 batches; INTEL(R) XEON(R) PLATINUM 8573C; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109246632,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.24,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9089cff515c49956cc56c3011a9fa9c9e4ccbcc9",
          "message": "fix(shim): return the text a page shows, in time that grows with the page (#45)",
          "timestamp": "2026-12-26T02:35:01+01:00",
          "tree_id": "4a3d34d4c51b86194170b7c402d524da1062c570",
          "url": "https://github.com/romnn/pdfium-wasm/commit/9089cff515c49956cc56c3011a9fa9c9e4ccbcc9"
        },
        "date": 1798249868012,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1119.3,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 3 compiles; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.293,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.738,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10537886,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.24,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 1.401,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 5.68,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39809991,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.24,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 8.509,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 14.228,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 185292331,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.35,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 24.946,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 69.136,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1105989530,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.35,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 37.845,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 48.841,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V45\"}},\"text\":\"median of 10 batches; AMD EPYC 9V45 96-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 50,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109246988,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8979f68e392ab0b2e5c6a57f13296012e9427796",
          "message": "fix(shim): keep form fields and hidden layers on copied pages (#46)",
          "timestamp": "2026-12-26T13:04:50+01:00",
          "tree_id": "6357fc613cb5a7c22ec0e0af2c763a4ba174c01d",
          "url": "https://github.com/romnn/pdfium-wasm/commit/8979f68e392ab0b2e5c6a57f13296012e9427796"
        },
        "date": 1798287252174,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 2185.7,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 3 compiles; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.516,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 16.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.365,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 33.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10537519,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.24,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.287,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 31.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 7.503,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39809811,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.24,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 13.336,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 21.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 22.499,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 185284950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.35,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 40.681,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 103.674,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1105989184,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.35,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 52.593,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 78.454,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.8,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109247190,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a79336307cf102769c15145e654987d057816702",
          "message": "perf(shim): parse a page once for calls in a row on it (#47)",
          "timestamp": "2026-12-26T14:09:38+01:00",
          "tree_id": "7aec4a05e3174caddf5f5b01da95bf3e3346809f",
          "url": "https://github.com/romnn/pdfium-wasm/commit/a79336307cf102769c15145e654987d057816702"
        },
        "date": 1798290775932,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1756.7,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 3 compiles; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.518,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 1.294,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10529277,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.24,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 2.221,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 7.285,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39797465,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.24,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 13.305,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 22.231,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 185094890,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.35,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 40.077,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 103.507,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1105916159,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.35,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 51.941,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 77.451,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 7763\"}},\"text\":\"median of 10 batches; AMD EPYC 7763 64-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 49.9,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109220052,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roman.dahm@gmx.de",
            "name": "Roman Dahm",
            "username": "romnn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78780ec9b621cb4d3d029418ee28598594a98b60",
          "message": "ci(test): cancel the macos jobs of a commit that a newer push to main overtakes (#48)",
          "timestamp": "2026-12-29T01:15:14+01:00",
          "tree_id": "d3beab86ac811432afab68b99b944a52b7d16afd",
          "url": "https://github.com/romnn/pdfium-wasm/commit/78780ec9b621cb4d3d029418ee28598594a98b60"
        },
        "date": 1798503527994,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "module/compile/wasm wall",
            "value": 1380.2,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"module\",\"operation\":\"compile\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 3 compiles; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native wall",
            "value": 0.38,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native rss",
            "value": 17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native instructions",
            "value": 5431950,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/native heap",
            "value": 0.17,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm wall",
            "value": 0.972,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm rss",
            "value": 34.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm instructions",
            "value": 10529294,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm heap",
            "value": 23.24,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "fixture/render/native wall",
            "value": 1.692,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native rss",
            "value": 32,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native instructions",
            "value": 16458117,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/native heap",
            "value": 14.96,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm wall",
            "value": 6.251,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm rss",
            "value": 45.1,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm instructions",
            "value": 39797465,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm heap",
            "value": 23.24,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "fixture/render/wasm guest-memory",
            "value": 17.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"fixture\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/text/native wall",
            "value": 10.47,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native rss",
            "value": 22,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native instructions",
            "value": 120423543,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/native heap",
            "value": 4.93,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm wall",
            "value": 17.992,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm rss",
            "value": 36.5,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm instructions",
            "value": 185094822,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm heap",
            "value": 25.35,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/text/wasm guest-memory",
            "value": 16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"text\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "arxiv/render/native wall",
            "value": 33.513,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native rss",
            "value": 51.3,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native instructions",
            "value": 483931387,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/native heap",
            "value": 31.16,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm wall",
            "value": 85.938,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm rss",
            "value": 67.4,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm instructions",
            "value": 1105916341,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm heap",
            "value": 25.35,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "arxiv/render/wasm guest-memory",
            "value": 38.19,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"arxiv\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          },
          {
            "name": "scan/render/native wall",
            "value": 44.699,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native rss",
            "value": 33.2,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native instructions",
            "value": 666387378,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/native heap",
            "value": 15.95,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"native\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm wall",
            "value": 64.576,
            "unit": "ms",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"wall\",\"label\":\"Wall time\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"cpu\":\"EPYC 9V74\"}},\"text\":\"median of 10 batches; AMD EPYC 9V74 80-Core Processor; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm rss",
            "value": 50,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"rss\",\"label\":\"Peak RSS\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"median of 10 processes; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm instructions",
            "value": 1109219870,
            "unit": "instructions",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"instructions\",\"label\":\"Instructions\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one callgrind run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm heap",
            "value": 23.25,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"heap\",\"label\":\"Peak heap\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\",\"valgrind\":\"valgrind-3.22.0\"}},\"text\":\"one massif run; valgrind-3.22.0; rustc 1.100.0 (0ef1bc386 2026-11-09)\"}"
          },
          {
            "name": "scan/render/wasm guest-memory",
            "value": 22.06,
            "unit": "MiB",
            "extra": "{\"benchtrail\":{\"version\":1,\"dimensions\":{\"document\":\"scan\",\"operation\":\"render\",\"engine\":\"wasm\"},\"metric\":{\"id\":\"guest-memory\",\"label\":\"Guest memory\",\"direction\":\"lower\"},\"environment\":{\"rustc\":\"rustc 1.100.0 (0ef1bc386 2026-11-09)\"}},\"text\":\"the instance's linear memory after the request\"}"
          }
        ]
      }
    ]
  }
}