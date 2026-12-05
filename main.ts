process.umask(0o022);
import { mkdirSync, writeFileSync } from "node:fs";

const text = "Bitcoin closes Dec 6 at $51,850: Dec 3 ranged from $59,640 to $50,855 and closed near $52.8k after record November ETF outflows, so drift toward the low beats a V-recovery. ";
const closing = "A close below $50,800 voids it; above $55,500, sellers are cleared.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text + closing, { mode: 0o644 });
