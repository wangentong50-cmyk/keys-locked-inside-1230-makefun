// Your keys locked themselves inside: the excuse, in the keys' own voice.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "We only locked ourselves in because you keep calling the spare 'the responsible one' in front of us, and frankly we needed one evening where nobody jangled us at a supermarket checkout.";

function assertOneSentence(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 200) {
    throw new Error("excuse must be 1 to 200 characters");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
  const enders = trimmed.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error("excuse must be exactly one sentence");
  }
  // The keys speak for themselves, and the grievance must be specific:
  // first-person plural, the spare, and one everyday humiliation.
  if (!trimmed.startsWith("We ")) {
    throw new Error("excuse must be in the keys' own voice");
  }
  for (const detail of ["spare", "jangled", "supermarket checkout"]) {
    if (!trimmed.includes(detail)) throw new Error(`excuse lost its detail: ${detail}`);
  }
  return trimmed;
}

const line = assertOneSentence(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
