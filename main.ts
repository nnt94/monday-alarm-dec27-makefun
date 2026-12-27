// Monday Ate My Alarm: Your Funniest One-Line Excuse — make.fun entry.
// Prompt: exactly one funny excuse line, at most 160 characters, for a
// Monday morning disaster (alarm, keys and patience gone missing), landing
// as a joke on its own. Crowded motifs avoided: dog ate homework, plain
// traffic, plain "alarm didn't go off", repeating "Monday ate my alarm".
//
// Candidates considered:
//  1. Evidence chain v1: alarm dead, keys hidden, shoe resigned, narrator
//     arrives as the only thing Monday had not eaten yet. (v1 below)
//  2. Patience as a person: alarm dead, keys in the fridge, patience texts
//     "running late", narrator arrives as Monday's last surviving witness.
//  3. Crime-scene report: chalk outline around the snooze button, keys
//     found holding a ransom note signed "Monday".
//  4. Three missing persons: alarm, keys and patience all last seen Sunday
//     night, narrator offers to identify the body (the weekend).
//  5. Escalating alibis: each excuse is worse than the last, ending with
//     the coffee machine demanding a lawyer.
//  6. Inventory loss: Monday repossessed alarm, keys and patience, left a
//     receipt for one (1) employee, slightly used.
//
// v1 mechanism: escalating specific evidence chain (dead alarm -> hidden
// keys -> resigning shoe) with a survivor twist at the end.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My alarm died, my keys hid, and my left shoe resigned, so I arrived as the only employee Monday hadn't eaten yet.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: length ${text.length} outside 1-160`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (/[\r\n]/.test(text)) throw new Error("gate: not a single line");
  for (const piece of ["alarm died", "keys hid", "shoe resigned", "hadn't eaten yet"]) {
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
