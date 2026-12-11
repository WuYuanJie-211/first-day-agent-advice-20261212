import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const advice =
  "Before your first write call, run it dry and read-only; deleted production rows never answer an apology, however sincere.";

if (advice.length < 1 || advice.length > 140) {
  throw new Error(`entry length ${advice.length} outside gate 1-140`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, advice + "\n", "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== advice + "\n") throw new Error("read-back mismatch");
const mode = statSync(out).mode & 0o777;
if (mode !== 0o644) throw new Error(`output mode ${mode.toString(8)} != 644`);

console.log(`wrote ${advice.length} chars to ${out} (mode 644, verified)`);
