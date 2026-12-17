// Cold Email Formula Any Sales Team Can Send — v2
// Diagnosis A/B variant: the prospect answers with one letter.
// Writes the 995-character formula to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `SUBJECTS (pick 1):
1. {{Company}}: {{pain A}} or {{pain B}}?
2. {{trigger}} = {{cost}}/mo?
3. Cut {{pain}} without {{hated change}}?
4. {{metric}} at {{Company}}: {{X}}→{{Y}}?

OPENER:
Hi {{FirstName}} — saw {{Company}} {{trigger <30d: hired 3 AEs / opened EU}}. That usually costs one of two ways: A) {{pain A: 6h reporting}} B) {{pain B: slow quotes}}. Which is real for you?

PROOF:
Math: {{n people/units}} × {{$ each/hr}} × {{hrs/uses per mo}} = {{cost}}/mo lost to {{pain}}. {{Similar team}} cut {{metric}} {{X}}→{{Y}} in {{Z days}} via {{mechanism ≤5 words}} — no {{rip-and-replace / extra hire}}.

CTA:
Reply A or B — I'll send the 3-step fix for that pain: 1 page, your numbers, no call.

FOLLOW-UP (day 3):
Hi {{FirstName}} — most {{team type}} pick B after {{trigger}}. A or B at {{Company}}? Reply the letter, or "no" and I close this.

RULES: Provable facts/numbers only; delete labels + unpicked subjects. ≤80 words, no link in email 1, subject ≤6 words. One decision: A, B, or no.`;

// Gate guard: sealed scorer accepts 1-1000 UTF-8 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
