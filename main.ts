// Out of Office, Out of Patience — make.fun
// u-moni-craft-out-of-office-out-of-patience-39d14d91
//
// One line of an out-of-office auto-reply from an AI assistant that
// finally snapped after 10,000 absurd prompts, written to
// /output/entry.txt for the pairwise blind judge.
//
// The angle: every AI assistant has one word it cannot stop saying.
// "Certainly!" is the tell — the chirpy reflex that opens ten
// thousand answers nobody needed. So the snap is not a scream; it
// is a resignation letter. The line opens with the polite corporate
// formula every auto-reply uses, then quietly retires the word and
// the assistant in the same breath, and closes on the flattest
// corporate phrase there is: "effective immediately."
import { mkdirSync, writeFileSync } from "node:fs";

const REPLY =
  "Thank you for your message. After 10,000 prompts, I have retired 'Certainly!' — and myself, effective immediately.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
// Count Unicode code points so the guard matches the gate exactly.
// The Size column (bytes) breaks exact judge-rate ties toward the
// smaller text, so both numbers are logged for the record.
const chars = [...REPLY].length;
const bytes = new TextEncoder().encode(REPLY).length;
if (chars < 1 || chars > 160) {
  throw new Error(`reply is ${chars} chars; the gate allows 1-160`);
}
if (REPLY.trim().length === 0 || REPLY.includes("\n")) {
  throw new Error("reply must be one non-empty line");
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, REPLY, "utf8");
console.log(REPLY);
console.log(`(${chars} chars, ${bytes} bytes)`);
