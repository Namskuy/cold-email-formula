// Cold Email Formula Any Sales Team Can Send — tier-check v3
// "2-Minute Receipt": the sender shows the arithmetic up front and
// invites the prospect to answer A, B, or correct the maths.
// This program only emits the formula; it takes no input, reads no
// network, and writes exactly one file for the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text is kept verbatim in one literal so what is reviewed
// here is byte-for-byte what lands in entry.txt. Placeholders in
// double braces are the parts a sales rep swaps per prospect.
const formula = `2-MINUTE RECEIPT — swap {{}} only
SUBJECT (pick 1):
1. {{Company}}: {{pain A}} or {{pain B}}?
2. {{trigger}} = {{$/mo}}?
3. {{metric}} {{X}}→{{Y}} at {{Company}}?

EMAIL:
Hi {{First}} — saw {{Company}} {{trigger <30d: hired 3 reps/opened site}}. Usually costs A) {{pain A: 6h reporting}} or B) {{pain B: slow quotes}}. Which is yours?
Receipt: {{n people/units}} × {{$/hr/unit}} × {{hrs/uses/mo}} = {{$/mo}} lost. {{Peer}} cut {{metric}} {{X}}→{{Y}} in {{Z days}} via {{mechanism, ≤5w}}, no {{hated change}}.
One reply: A, B, or correct my math. I'll send its 3-step fix: 1 page, your numbers, no call. — {{Name}}

FOLLOW-UP (day 3): Hi {{First}} — A, B, or no? I send it or close this. Wrong person? Who owns {{pain}} at {{Company}}?
Day 7: Closing this — reply "reopen" anytime.

CHECK: Send only if trigger sourced, math ≥{{floor $500/mo}}, pains = costs buyer already pays (time/money/risk, any product). ≤75 words, no link, subject ≤6 words; delete labels/unpicked. Eg 4×$40×24h=$3,840/mo.`;

// Scorer gate: entry.txt must hold 1-1000 characters and real content.
// Count code points, not UTF-16 units, so arrows and × count once.
function assertWithinGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 1000 || text.trim().length === 0) {
    throw new Error(`entry is ${count} chars, outside the 1-1000 gate`);
  }
  return count;
}

const charCount = assertWithinGate(formula);

// The harness points MAKEFUN_OUTPUT_DIR at its output folder; /output
// is the documented fallback when the variable is absent. An empty
// value is treated as absent so a stray env var cannot redirect the
// entry into the current working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const entryPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, formula, "utf8");

console.log(`wrote ${entryPath} (${charCount} chars)`);
