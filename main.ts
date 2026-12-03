import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });

const text = "Bitcoin closes Dec 6 at $51,850: Dec 3 fell from $59,652 to $50,855 as spot ETFs hit a 10th straight outflow session, so drift toward the low beats a V-recovery. A close below $50,800 voids it; above $55,500, sellers are cleared.";
writeFileSync("/output/entry.txt", text, { encoding: "utf8", mode: 0o644 });
