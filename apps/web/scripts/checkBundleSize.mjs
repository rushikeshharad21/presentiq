import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const DIST_DIR = "dist";
const BYTES_PER_KB = 1024;

const budget = JSON.parse(readFileSync("bundle-budget.json", "utf8"));
const budgetBytes = budget.initialJsGzipKb * BYTES_PER_KB;

function gzipBytes(relativePath) {
  return gzipSync(readFileSync(join(DIST_DIR, relativePath))).length;
}

function formatKb(bytes) {
  return `${(bytes / BYTES_PER_KB).toFixed(1)} KB`;
}

function findEntryScripts() {
  const html = readFileSync(join(DIST_DIR, "index.html"), "utf8");
  const matches = html.matchAll(/(?:src|href)="\/(assets\/[^"]+\.js)"/g);
  return [...new Set([...matches].map((match) => match[1]))];
}

function findAllScripts() {
  return readdirSync(join(DIST_DIR, "assets"))
    .filter((name) => name.endsWith(".js"))
    .map((name) => `assets/${name}`);
}

function isIgnored(path) {
  return budget.ignoredChunkPatterns.some((pattern) => path.includes(pattern));
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

const entries = findEntryScripts();
if (entries.length === 0) {
  fail(
    "Could not find any entry script in dist/index.html. The build output format may have changed.",
  );
}

const entryBytes = entries.reduce((total, path) => total + gzipBytes(path), 0);
const routeChunks = findAllScripts()
  .filter((path) => !entries.includes(path) && !isIgnored(path))
  .map((path) => ({ path, bytes: gzipBytes(path) }))
  .sort((a, b) => b.bytes - a.bytes);

const largestChunk = routeChunks[0] ?? { path: "none", bytes: 0 };
const worstFirstLoad = entryBytes + largestChunk.bytes;

console.log(`Entry scripts:        ${formatKb(entryBytes)} (${entries.join(", ")})`);
console.log(`Largest route chunk:  ${formatKb(largestChunk.bytes)} (${largestChunk.path})`);
console.log(`Worst first load:     ${formatKb(worstFirstLoad)} of ${formatKb(budgetBytes)}`);

if (worstFirstLoad > budgetBytes) {
  fail(`FAIL: over budget by ${formatKb(worstFirstLoad - budgetBytes)}.`);
}

console.log("PASS: within budget.");
