import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late: a goose crossing guard checked every duck's ID, then mine, and stamped my excuse 'suspicious' in green ink.";

// The kit gate allows up to 200 characters, but this entry was
// written to the tighter brief: one sentence, at most 140 characters.
const endings = line.match(/[.!?]/g) ?? [];
if (line.length > 140) {
  throw new Error(`Entry is ${line.length} characters, over the 140 limit.`);
}
if (endings.length !== 1 || !line.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence.");
}
if (line.includes("\n")) {
  throw new Error("Entry must fit on one line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
