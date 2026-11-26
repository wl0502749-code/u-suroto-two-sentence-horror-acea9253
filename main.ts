import { mkdirSync, writeFileSync } from "node:fs";

// Two-Sentence Horror: one original story, exactly two sentences.
// The program is fully deterministic: every run writes the same text.
const STORY =
  "My grandfather's last words were \"don't let it in wearing my face,\" and at the funeral we all agreed it was his best joke yet. " +
  "This morning my grandfather knocked on the door, laughed at how long the joke took to land, and asked me to let him in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
console.log(STORY);
