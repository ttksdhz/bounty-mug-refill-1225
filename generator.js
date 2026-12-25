// generator.js — deterministic generator for the "Empty Mug, 3 PM" entry.
// It prints the exact entry text to stdout. No randomness, no I/O besides
// stdout, so repeated runs are byte-identical.
const ENTRY =
  "Hey human, it's 3 PM, my belly (aka this mug) is empty, " +
  "the copier's jammed and the boss's PowerPoint is still loading. " +
  "Rescue me with coffee?";

process.stdout.write(ENTRY);
