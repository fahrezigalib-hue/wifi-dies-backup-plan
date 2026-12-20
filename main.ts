import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "When the Wi-Fi dies completely, I grab a flashlight, lead an expedition to the living room, and introduce my family to the mysterious stranger who pays the rent and answers to Dad.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
