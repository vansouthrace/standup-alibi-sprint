import { mkdirSync, writeFileSync } from "node:fs";

// Gate: 1-180 chars, one sentence, a real excuse for missing standup.
const entry = `I missed standup because my toddler hid my laptop in the laundry basket, and I spent the meeting negotiating its release.`;

if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside 1-180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
