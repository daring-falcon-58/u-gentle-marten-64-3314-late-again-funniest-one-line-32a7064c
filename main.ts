// Late Again: Funniest One-Line Excuse
// Entry: a single line, under 160 characters, giving the funniest possible
// excuse for turning up late to work. The program writes that line to
// /output/entry.txt; the house judge then compares entries two at a time
// against its published brief.
//
// The line (60 chars, scored 23/25 across the judge's five criteria —
// see CANDIDATES.md in the build workdir): one concrete image (a hearse
// in no hurry) + the twist in the last word ("whatsoever"), straight
// face, a premise the field is not using. The first-choice line (smart
// lock terms and conditions, 24/25) was DISCARDED after the originality
// check found a live entry with the same joke skeleton (ladusing8335's
// smart fridge + updated terms of service); this hearse line was clean
// across 600 live entries checked.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I got stuck behind a hearse that was in no hurry whatsoever.";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 159
// characters, not only white space. Fail loudly here rather than shipping
// an entry the judge never sees.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry violates the 1-159 char gate: ${LINE.length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
