/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 *
 * The check of the browser engine's two files against the pin in
 * packages/runtime-browser/package.json. An engine runs one language version
 * only, so a wrong file must stop the build, not a visitor's first run.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const REPO_ROOT = fileURLToPath(new URL("..", import.meta.url));
export const RUNTIME_DIR = join(REPO_ROOT, "packages/runtime-browser");

export function readEnginePin() {
  return JSON.parse(readFileSync(join(RUNTIME_DIR, "package.json"), "utf8")).engine;
}

/** Throws unless `dir` holds the pinned engine. */
export function assertEngine(dir) {
  const pin = readEnginePin();
  for (const [file, expected] of [
    ["veritas_engine.wasm", pin.sha256],
    ["wasm_exec.js", pin.wasmExecSha256],
  ]) {
    let bytes;
    try {
      bytes = readFileSync(join(dir, file));
    } catch {
      throw new Error(`The browser engine is incomplete: ${file} is missing from ${dir}.`);
    }
    const actual = createHash("sha256").update(bytes).digest("hex");
    if (actual !== expected) {
      throw new Error(
        `${file} is not the pinned browser engine ${pin.version}. ` +
          `Expected SHA-256 ${expected}, found ${actual}.`,
      );
    }
  }
  return pin;
}
