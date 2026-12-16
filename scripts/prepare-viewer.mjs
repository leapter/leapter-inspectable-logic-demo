/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 */
import { createHash } from "node:crypto";
import {
  lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync,
  rmSync, writeFileSync,
} from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const web = fileURLToPath(new URL("../web/", import.meta.url));
const destination = join(web, "public/vendor/leapter-viewer");
const entry = "leapter-blueprint-viewer.esm.js";
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

function prepare(bundle, digest) {
  if (!bundle || !digest) {
    throw new Error("Usage: node scripts/prepare-viewer.mjs <bundle-directory> <approved-manifest-sha256>");
  }
  if (lstatSync(destination, { throwIfNoEntry: false })) {
    throw new Error("Move the existing web/public/vendor/leapter-viewer outside web/public first.");
  }

  const manifest = readFileSync(join(bundle, "viewer.sha256"));
  if (sha256(manifest) !== digest) throw new Error("Unapproved viewer.sha256 checksum.");
  const lines = manifest.toString("utf8").trimEnd().split(/\r?\n/);
  const remaining = new Set(lines);
  if (remaining.size !== lines.length) throw new Error("Duplicate viewer.sha256 entry.");

  const source = join(bundle, "viewer");
  if (!lstatSync(source).isDirectory()) throw new Error("Expected a viewer directory.");
  const stage = mkdtempSync(join(web, ".viewer-"));
  try {
    // Derive paths from actual files only. Never use manifest text as a path.
    for (const file of readdirSync(source, { recursive: true, withFileTypes: true })) {
      if (file.isDirectory()) continue;
      if (!file.isFile()) throw new Error(`Expected a regular file: ${file.name}`);
      const path = join(file.parentPath, file.name);
      const name = relative(source, path).split(sep).join("/");
      const bytes = readFileSync(path);
      if (!remaining.delete(`${sha256(bytes)}  viewer/${name}`)) {
        throw new Error(`Unexpected file or checksum mismatch: ${name}`);
      }
      const target = join(stage, name);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, bytes, { flag: "wx" });
    }
    if (remaining.size) throw new Error(`Missing viewer file: ${remaining.values().next().value}`);
    if (!lstatSync(join(stage, entry), { throwIfNoEntry: false })?.isFile()) {
      throw new Error(`Missing viewer entry: ${entry}`);
    }
    mkdirSync(dirname(destination), { recursive: true });
    renameSync(stage, destination);
    console.log(`Prepared ${lines.length} files in web/public/vendor/leapter-viewer.`);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}

try {
  prepare(process.argv[2], process.argv[3]);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
