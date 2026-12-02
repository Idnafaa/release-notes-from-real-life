import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Release note for a real-life habit, filed the way a tracker would close it:
// the bug report, the timestamps that convict, and the verdict nobody appeals.
const note =
  "BUG #4821: Said 'one episode' at 23:40. System closed at 02:15 with season finished. Marked WONTFIX.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const out = outDir.endsWith("/") ? outDir + "entry.txt" : outDir + "/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, note + "\n", "utf8");
console.log(note);
