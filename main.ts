// One Word for Monday — make.fun bounty
// u-jackxyz72-one-word-for-monday-b652034d
//
// The entry is a single word offered as the new name for Monday.
// It is written deterministically to /output/entry.txt — no clock,
// no environment, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// Primday: "prim" (first, prime) + "day", built on the same pattern as
// Monday and Tuesday. Short, pronounceable, brisk — the first day of
// the working week, named like a day on the calendar.
const WORD = "Primday";

// The gate requires 1–20 characters and a single word, so enforce it
// here before writing: fail loudly instead of emitting an invalid entry.
if (!/^[^\s]{1,20}$/u.test(WORD)) {
  throw new Error("entry word must be a single word of 1-20 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
