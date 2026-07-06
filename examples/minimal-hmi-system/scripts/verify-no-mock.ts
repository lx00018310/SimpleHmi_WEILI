import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["apps/api/src", "apps/web-hmi/src", "packages/contracts/src"];
const blocked = /\bmock\b|fake success|silent fallback/i;
const findings: string[] = [];

for (const root of roots) {
  scan(root);
}

if (findings.length > 0) {
  console.error("production source contains forbidden mock-like terms:");
  for (const finding of findings) console.error(`- ${finding}`);
  process.exit(1);
}

console.log("no forbidden mock terms in production source");

function scan(directory: string): void {
  for (const entry of readdirSync(directory)) {
    const fullPath = join(directory, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      scan(fullPath);
      continue;
    }
    if (!/\.(ts|tsx)$/.test(entry)) continue;
    const text = readFileSync(fullPath, "utf8");
    if (blocked.test(text)) findings.push(fullPath);
  }
}

