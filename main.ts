import { mkdirSync, writeFileSync } from "node:fs";

const line = "At 1%, I leave you my 47 tabs, three alarms, and the boarding pass you swore you'd screenshot — tell my charger I was brave and mostly charged.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
