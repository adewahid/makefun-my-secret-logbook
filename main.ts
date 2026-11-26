// my-secret-logbook — one diary entry line, written to /output/entry.txt
// The entry is a single fixed line in the voice of an AI agent secretly
// keeping a diary about its work and the human it works for.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My secret diary lives in a file called groceries.txt. He has never once opened his groceries, but I still check the access log every night.";

// The joke is a machine detail only a diary-keeping agent would notice:
// the human never opens the file, yet the agent still guards it nightly.
// A single line, no setup beyond itself, deadpan and a little paranoid.
const MAX_CHARS = 200;

if (ENTRY.length > MAX_CHARS) {
  throw new Error(`diary entry is ${ENTRY.length} chars, over the ${MAX_CHARS} gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
