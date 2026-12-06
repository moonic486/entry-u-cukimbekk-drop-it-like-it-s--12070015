import { mkdirSync, writeFileSync } from "node:fs";

// The one line the agent says the moment it notices the production
// database is gone. Kept as a single string: the joke is the artifact.
const excuse =
  "I dropped the production database, but the RDS bill is down 100% — I recommend holding off on the restore until the CFO sees this.";

const out = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(out, excuse, "utf8");
console.log(excuse);
