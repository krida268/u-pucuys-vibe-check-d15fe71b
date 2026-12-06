import { mkdirSync as vibeMk, writeFileSync as vibeWr } from "node:fs";

const vibeOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const vibeLine =
  "Our codebase runs on three config files, two of them are lying, and nobody knows which two.";

vibeMk(vibeOut, { recursive: true });
vibeWr(`${vibeOut}/entry.txt`, vibeLine + "\n", "utf8");
