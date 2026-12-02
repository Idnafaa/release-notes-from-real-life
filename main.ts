import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "BUG #4821: Said 'one episode' at 23:40. System closed at 02:15 with season finished. Marked WONTFIX.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
