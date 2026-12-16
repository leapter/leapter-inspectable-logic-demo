#!/usr/bin/env node
/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 *
 * Compiles the project in `leapter/` to web/public/blueprints/project.json.
 * The browser engine runs that file and Glass Mode draws the same one.
 *
 * Usage (from the repo root): pnpm convert:blueprints [--watch]
 *
 * A source that does not compile leaves the last good file in place and exits
 * with 1. With --watch the process reports the error and waits for the fix.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, renameSync, rmSync, watch } from "node:fs";
import { basename, join } from "node:path";
import { assertEngine, REPO_ROOT, RUNTIME_DIR } from "./engine.mjs";

const CLI = join(REPO_ROOT, ".leapter-tools/cli/leapter-cli.cjs");
const SOURCE = join(REPO_ROOT, "leapter");
const OUT_DIR = join(REPO_ROOT, "web/public/blueprints");
const DESCRIPTORS = ["leapter.project", "veritas.json"];

function convert() {
  try {
    assertEngine(RUNTIME_DIR);
  } catch (error) {
    console.error(error.message);
    return false;
  }
  mkdirSync(OUT_DIR, { recursive: true });
  // Beside the target, so that a page never loads a half-written file.
  const next = join(OUT_DIR, ".project.json");
  try {
    const { status, error } = spawnSync(
      process.execPath,
      [CLI, "package", "--payload", SOURCE, "-o", next],
      { cwd: REPO_ROOT, stdio: ["ignore", "ignore", "inherit"] },
    );
    if (error) console.error(error.message);
    if (status !== 0) {
      console.error("The blueprints did not compile. web/public/blueprints was not changed.");
      return false;
    }
    renameSync(next, join(OUT_DIR, "project.json"));
    console.log("Compiled leapter/ to web/public/blueprints/project.json");
    return true;
  } finally {
    rmSync(next, { force: true });
  }
}

const converted = convert();
if (process.argv.includes("--watch")) {
  let timer;
  // Editors save in several steps, so wait for the last one.
  watch(SOURCE, { recursive: true }, (_event, file) => {
    if (file && !file.endsWith(".vts") && !DESCRIPTORS.includes(basename(file))) return;
    clearTimeout(timer);
    timer = setTimeout(convert, 50);
  });
  console.log("Watching leapter/ for changes...");
} else {
  process.exitCode = converted ? 0 : 1;
}
