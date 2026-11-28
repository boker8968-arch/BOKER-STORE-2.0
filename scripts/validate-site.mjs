import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];
const htmlFiles = [];

function fail(message) {
  errors.push(message);
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}

walk(root);

for (const file of htmlFiles) {
  const source = fs.readFileSync(file, "utf8");
  const relative = path.relative(root, file);
  if (!/<html\\b/i.test(source)) fail(`${relative}: missing html element`);
  if (!/<meta\\s+charset=/i.test(source)) fail(`${relative}: missing charset declaration`);
  const attrPattern = /\\b(?:href|src)=["']([^"']+)["']/gi;
  for (const match of source.matchAll(attrPattern)) {
    const value = match[1].trim();
    if (!value || value.startsWith("#") || /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(value)) continue;
    const clean = decodeURIComponent(value.split(/[?#]/, 1)[0]);
    if (!clean) continue;
    const target = path.resolve(path.dirname(file), clean);
    const candidates = [target, path.join(target, "index.html")];
    if (!candidates.some(candidate => fs.existsSync(candidate))) {
      fail(`${relative}: broken local reference ${value}`);
    }
  }
}

const manifestPath = path.join(root, "manifest.webmanifest");
try {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  if (!manifest.name || !manifest.start_url || !manifest.scope || !Array.isArray(manifest.icons)) {
    fail("manifest.webmanifest: required PWA fields are missing");
  }
} catch (error) {
  fail(`manifest.webmanifest: invalid JSON (${error.message})`);
}

const swPath = path.join(root, "sw.js");
if (!fs.existsSync(swPath)) {
  fail("sw.js: service worker file is missing");
} else {
  const sw = fs.readFileSync(swPath, "utf8");
  const block = sw.match(/const\\s+CORE_ASSETS\\s*=\\s*\\[([\\s\\S]*?)\\];/);
  if (!block) {
    fail("sw.js: CORE_ASSETS list was not found");
  } else {
    for (const match of block[1].matchAll(/["']([^"']+)["']/g)) {
      const asset = path.resolve(root, match[1]);
      if (!fs.existsSync(asset)) fail(`sw.js: precache asset missing: ${match[1]}`);
    }
  }
}

const expectedPages = [
  "apps/boker-cash.html",
  "apps/platform-al-tafawuq.html",
  "apps/ffb-33-academic-hub.html",
  "apps/boker-football-3d.html",
  "apps/coming-soon.html",
];
for (const page of expectedPages) {
  if (!fs.existsSync(path.join(root, page))) fail(`catalogue page missing: ${page}`);
}

if (errors.length) {
  console.error("BOKER STORE validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`BOKER STORE validation passed: ${htmlFiles.length} HTML pages, manifest, service worker precache, and 5 catalogue pages checked.`);
