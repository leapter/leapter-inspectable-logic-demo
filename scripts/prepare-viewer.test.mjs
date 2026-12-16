/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync,
  rmSync, symlinkSync, writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const entry = "leapter-blueprint-viewer.esm.js";
const chunk = "assets/chunk.js";
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "prepare-viewer-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "scripts"));
  copyFileSync(new URL("./prepare-viewer.mjs", import.meta.url), join(root, "scripts/prepare-viewer.mjs"));
  mkdirSync(join(root, "web/public"), { recursive: true });
  const source = join(root, "bundle/viewer");
  const dest = join(root, "web/public/vendor/leapter-viewer");
  mkdirSync(join(source, "assets"), { recursive: true });
  writeFileSync(join(source, entry), "import './assets/chunk.js'");
  writeFileSync(join(source, chunk), "export const value = 42");

  function approve(files) {
    const lines = files.map((name) => `${sha256(readFileSync(join(source, name)))}  viewer/${name}\n`).join("");
    writeFileSync(join(root, "bundle/viewer.sha256"), lines);
    return sha256(lines);
  }
  const digest = approve([entry, chunk]);
  function run(expected = digest) {
    return spawnSync(process.execPath, ["scripts/prepare-viewer.mjs", "bundle", expected], {
      cwd: root, encoding: "utf8",
    });
  }
  function reject(pattern, expected) {
    const result = run(expected);
    assert.equal(result.status, 1);
    assert.match(result.stderr, pattern);
    assert.equal(existsSync(dest), false);
    assert.deepEqual(readdirSync(join(root, "web")), ["public"]);
  }
  return { source, dest, approve, run, reject };
}

test("prepares the complete viewer once and leaves existing copies untouched", (t) => {
  const { source, dest, run } = fixture(t);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  for (const name of [entry, chunk]) {
    assert.deepEqual(readFileSync(join(dest, name)), readFileSync(join(source, name)));
  }
  writeFileSync(join(dest, entry), "existing");
  assert.match(run().stderr, /Move the existing/);
  assert.equal(readFileSync(join(dest, entry), "utf8"), "existing");
});

test("rejects changed, missing and unlisted files and a rewritten checksum list", (t) => {
  const { source, approve, reject } = fixture(t);
  writeFileSync(join(source, chunk), "changed");
  reject(/checksum mismatch/);
  rmSync(join(source, chunk));
  reject(/Missing viewer file/);
  writeFileSync(join(source, "extra"), "private");
  reject(/Unexpected file/);
  approve([entry, "extra"]);
  reject(/Unapproved/);
  rmSync(join(source, entry));
  reject(/Missing viewer entry/, approve(["extra"]));
});

test("rejects links even if the target bytes match", (t) => {
  const { source, reject } = fixture(t);
  const copy = join(source, "../outside");
  copyFileSync(join(source, chunk), copy);
  rmSync(join(source, chunk));
  symlinkSync(copy, join(source, chunk));
  reject(/regular file/);
});
