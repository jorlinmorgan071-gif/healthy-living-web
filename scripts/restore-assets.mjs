#!/usr/bin/env node
/**
 * Restores binary assets (product photography, 3D label textures) from the
 * base64 mirror in assets/b64/ into public/.
 *
 * Why: this repository is pushed through the GitHub REST API, which only
 * accepts text content. Binary files are therefore stored base64-encoded
 * under assets/b64/ (same folder structure as public/) and materialised on
 * disk by this script. `bun install` runs it automatically (postinstall).
 *
 * Run manually at any time:  node scripts/restore-assets.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "assets", "b64");
const dst = join(root, "public");

if (!existsSync(src)) {
  console.log("assets/b64 not found — nothing to restore.");
  process.exit(0);
}

let files = 0;
let bytes = 0;

function walk(dir, rel = "") {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const relPath = rel ? `${rel}/${entry}` : entry;
    if (statSync(full).isDirectory()) {
      walk(full, relPath);
    } else if (entry.endsWith(".b64")) {
      const target = join(dst, relPath.slice(0, -4)); // strip ".b64"
      const b64 = readFileSync(full, "utf8").replace(/\s+/g, "");
      const buf = Buffer.from(b64, "base64");
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, buf);
      files += 1;
      bytes += buf.length;
    }
  }
}

walk(src);
console.log(`✔ restored ${files} binary asset(s) (${(bytes / 1024).toFixed(1)} KB) into public/`);
