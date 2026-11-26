import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

// One line, 90 chars: hail over Pebblewick, timed to the minute.
const PICK =
  "Hail in Pebblewick, 2 to 2:04 pm: one stone per roof. The insurance office closes at 1:59.";

mkdirSync("/output", { recursive: true });
const target = "/output/entry.txt";
writeFileSync(target, PICK, "utf8");
chmodSync(target, 0o644);
