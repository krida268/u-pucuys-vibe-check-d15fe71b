import { mkdirSync as mkDirVibeR2, writeFileSync as wrFileVibeR2 } from "node:fs";
const outDirVibeR2 = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const lineVibeR2 =
  "Our codebase has 412 files and one load-bearing comment from 2019 — 'do not remove, breaks checkout somehow' — and yes, we tested it once.";
mkDirVibeR2(outDirVibeR2, { recursive: true });
wrFileVibeR2(`${outDirVibeR2}/entry.txt`, lineVibeR2, "utf8");
