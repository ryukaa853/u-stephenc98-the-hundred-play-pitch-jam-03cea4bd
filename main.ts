// The Hundred-Play Pitch Jam — entry program.
// Writes one four-line pitch for an original game (at most 120 words,
// at most 800 characters, plain text) to /output/entry.txt.
// The pitch: Lanternfall — the last lighthouse keeper burns memories
// as lamp fuel; every night the sea shuffles memories, coastline and
// ships, so no two nights share a storm, fuel or rescue, and the
// keeper returns to save the ship lost last night.
import { mkdirSync, writeFileSync } from "node:fs";

const LINES = [
  "Name: Lanternfall",
  "Hook: You are the last lighthouse keeper, and every night the sea steals one of your memories to build the next day's storm.",
  "Core loop: In your first 30 seconds you light the lamp, choose which memory to burn as fuel, and swing the beam to guide one ship safely home.",
  "Why replay: Each night the sea shuffles your memories, the coastline, and the ships, so no two nights share a storm, fuel, or rescue — and you return to save the ship you lost last night.",
];

const TEXT = LINES.join("\n");

// The sealed scorer only accepts 1-800 characters of non-whitespace
// text. The brief also caps the pitch at 120 words and exactly four
// lines (Name, Hook, Core loop, Why replay). Validate before writing
// so a bad pitch fails loudly here instead of silently scoring 0.
function validatePitch(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(
      `entry text must be 1-800 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be whitespace only");
  }
  const lines = text.split("\n");
  if (lines.length !== 4) {
    throw new Error(`entry must be exactly 4 lines, got ${lines.length}`);
  }
  const words = text.split(/\s+/).filter((w) => w.length > 0).length;
  if (words > 120) {
    throw new Error(`entry must be at most 120 words, got ${words}`);
  }
  const labels = ["Name:", "Hook:", "Core loop:", "Why replay:"];
  labels.forEach((label, i) => {
    if (!lines[i].startsWith(label)) {
      throw new Error(`line ${i + 1} must start with ${label}`);
    }
  });
  // The brief asks for a one-sentence hook: line 2 must carry exactly
  // one sentence (one full stop, at its end) so the pitch cannot smuggle
  // in a second hook sentence.
  const hook = lines[1];
  if ((hook.match(/\./g) ?? []).length !== 1 || !hook.endsWith(".")) {
    throw new Error("hook line must be exactly one sentence");
  }
}

validatePitch(TEXT);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
