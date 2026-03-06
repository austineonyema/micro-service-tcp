import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const allowedRootLock = "package-lock.json";
const forbiddenLocks = new Set([
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lockb",
]);

const ignoreDirs = new Set(["node_modules", ".git", "dist", "coverage"]);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (ignoreDirs.has(name)) continue;
    const full = join(dir, name);
    const stat = statSync(full);
    if (stat.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

if (!existsSync(join(root, allowedRootLock))) {
  console.error("ERROR: Root package-lock.json is missing.");
  process.exit(1);
}

const offenders = [];
for (const file of walk(root)) {
  const rel = relative(root, file).replace(/\\/g, "/");
  const base = rel.split("/").pop();
  if (!base || !forbiddenLocks.has(base)) continue;
  if (rel === allowedRootLock) continue;
  offenders.push(rel);
}

if (offenders.length) {
  console.error("ERROR: Only root package-lock.json is allowed.");
  console.error("Found forbidden lockfiles:");
  for (const f of offenders) console.error(` - ${f}`);
  process.exit(1);
}

console.log("Lockfile policy check passed.");
