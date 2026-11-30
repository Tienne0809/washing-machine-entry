import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest thing the washing machine would say, in its own voice:
// theatrical about the spin, filing complaints against itself.
const ENTRY =
  "My lint filter has seen things. I scream at 1,200 RPM every spin cycle and you still call it 'the wash.' I've filed fourteen noise complaints. Against myself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
