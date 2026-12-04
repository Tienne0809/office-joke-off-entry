import { mkdirSync, writeFileSync } from "node:fs";

// How the joke works:
//   Setup    — a performance review invites a thoughtful, constructive
//              answer about what the manager could improve.
//   Constraint — the reply box only fits three characters, which seems
//              to force the answer down to almost nothing.
//   Deflation — instead of shrinking the feedback, the narrator shrinks
//              the target: the three characters name the manager himself,
//              so the tiny limit becomes the whole punchline.
//
// The text is a single fixed sentence: deterministic, no randomness,
// no input, the same output on every run.
function officeJoke(): string {
  return "My performance review asks what my manager could improve, but the text box only fits three characters, so I wrote 'him'.";
}

// Write the joke to the fixed output path, creating /output first so a
// fresh environment with no such directory still produces the entry file.
function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeEntry(officeJoke());
