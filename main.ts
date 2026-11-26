// Five Seconds to Explain the Glass — a make.fun Mini entry.
//
// The brief asks for the single sentence a house cat would say in the
// five seconds after sweeping a glass off the table, at most 200
// characters, in the cat's own voice. No apology and no confession —
// just the most convincing case a cat can make for itself.
//
// The cat does not deny the glass fell. It reframes the fall: it was
// already falling when the cat got here, and the cat merely supervised
// gravity, as is its contractual duty. Denial would be weak; a job
// description is unanswerable. The cat is not a suspect. It is middle
// management.
//
// Node 24, standard library only, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's defence is built from fragments, the way a cat would
// assemble an alibi: a denial of involvement, a claim about gravity,
// and a job title that makes the whole thing someone else's problem.
// A Map keeps the fragments labelled, so each piece of the defence
// can be read — and cross-examined — on its own.
const DEFENCE = new Map<string, string>([
  ["timeline", "It was already falling when I got here"],
  ["role", "I merely supervised gravity"],
  ["contract", "as is my contractual duty"],
]);

// The sentence is assembled inside an IIFE so the entry is a single
// computed value: timeline first, then role, then contract, each
// clause tightening the alibi until the cat is, legally speaking,
// innocent. A cat would want the sentence finished before anyone
// asks a follow-up question.
const LINE: string = ((): string => {
  const timeline = DEFENCE.get("timeline") ?? "";
  const role = DEFENCE.get("role") ?? "";
  const contract = DEFENCE.get("contract") ?? "";
  return `${timeline}. ${role}, ${contract}.`;
  // Note the punctuation: a full stop after the timeline (the cat
  // states a fact), a comma after the role (the cat is still talking),
  // a full stop at the end (the cat is done, and so is the glass).
})();

// The gate sealed in the bounty kit: the entry must be UTF-8 text of
// 1 to 200 characters, not only white space, and a single line.
function checkGlass(line: string): boolean {
  const length = [...line].length;
  if (line.trim() === "") return false;
  if (length < 1 || length > 200) return false;
  if (line.includes("\n")) return false;
  // The alibi only holds if all three fragments made it into the
  // sentence: a cat with a missing clause is a cat with a hole in its
  // story, and the judge would notice.
  for (const fragment of DEFENCE.values()) {
    if (!line.includes(fragment)) return false;
  }
  return true;
}

// Where the entry goes: $MAKEFUN_OUTPUT_DIR when the harness sets it,
// otherwise a local /output folder. The folder is created if needed.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  if (!checkGlass(LINE)) {
    throw new Error("glass explanation failed the gate");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // No trailing newline and no extra bytes: the file is the sentence
  // and nothing else, so two runs always produce byte-identical output
  // — unlike the glass, which produced several pieces.
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}

main();
