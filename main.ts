// Monday Ate My Alarm: Your Funniest One-Line Excuse — make.fun entry.
// Prompt: exactly one funny excuse line, at most 160 characters, for a
// Monday morning disaster (alarm, keys and patience gone missing), landing
// as a joke on its own. Crowded motifs avoided: dog ate homework, plain
// traffic, plain "alarm didn't go off", repeating "Monday ate my alarm".
//
// Candidates considered:
//  1. Evidence chain v1: alarm dead, keys hidden, shoe resigned, narrator
//     arrives as the only thing Monday had not eaten yet. (v1)
//  2. Patience as a person: alarm dead, keys in the fridge, patience texts
//     "running late", narrator arrives as Monday's last surviving witness.
//     (revision 1)
//  3. Crime-scene report: chalk outline around the snooze button, keys
//     found holding a ransom note signed "Monday".
//  4. Three missing persons: alarm, keys and patience all last seen Sunday
//     night, narrator offers to identify the body (the weekend).
//  5. Escalating alibis: each excuse is worse than the last, ending with
//     the coffee machine demanding a lawyer.
//  6. Inventory loss: Monday repossessed alarm, keys and patience, left a
//     receipt for one (1) employee, slightly used.
//
// Revision 1 reasoning: v1's shoe is random — any object could resign, so
// the chain feels assembled rather than escalating. The prompt itself
// names three casualties (alarm, keys, patience), so use exactly those,
// each worse than the last: the alarm is dead (ordinary), the keys are in
// the fridge (specific, visual, self-incriminating — only the narrator
// could have put them there Sunday night), and patience has become a
// person who texts "running late" like a coworker who will also be late.
// The twist then reframes the whole excuse as a disaster report: the
// narrator is not late, they are Monday's last surviving witness.
//
// Revision 2 reasoning (final): drop the "First/then/then" scaffolding —
// the commas already carry the escalation, and a real excuse fired off at
// work is breathless, not numbered. Spend the saved characters on one
// concrete fact, the 8:40 arrival, so the witness twist lands as a
// report with a timestamp instead of a slogan. "Were in the fridge" beats
// "turned up in the fridge": shorter, and it quietly admits the narrator
// eventually found them there. Final line is 15 characters shorter than
// revision 1 with strictly more information in it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My alarm died, my keys were in the fridge, my patience texted 'running late' — I arrived at 8:40 as Monday's last surviving witness.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  // Mechanism pieces: the three named casualties in escalating order, the
  // fridge detail, patience's text, the timestamp, the witness twist.
  for (const piece of ["alarm died", "keys were in the fridge", "patience texted 'running late'", "8:40", "last surviving witness"]) {
    if (!text.includes(piece)) throw new Error(`mechanism piece missing: ${piece}`);
  }
}

validate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

const back = readFileSync(out, "utf8").replace(/\n$/, "");
validate(back);
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`${back} (${back.length}/160 characters)`);
