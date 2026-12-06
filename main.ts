import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const vibeLine =
  "We added one retry in 2019; it now retries the retry, pages me at 3 a.m., and has its own on-call rotation.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), vibeLine);
