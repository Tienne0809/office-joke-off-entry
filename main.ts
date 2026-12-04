import { mkdirSync, writeFileSync } from "node:fs";

// One original office-life one-liner. Deterministic: the same text on every run.
const JOKE =
  "My performance review asks what my manager could improve, but the text box only fits three characters, so I wrote 'him'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
