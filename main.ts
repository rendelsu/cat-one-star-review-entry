import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const text = "One star: the human stole my chair, guards the warm keyboard, and replaced lap time with a video call.";

process.umask(0o022);
const outputDir = "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
const outputFile = outputDir + "/entry.txt";
writeFileSync(outputFile, text + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outputFile, 0o644);
