/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 *
 * Compiles copies of leapter/ in temporary folders: after an edit, with a
 * mistake in the source, and with a damaged engine. Run with
 * node --test scripts/convert-blueprints.test.mjs
 */
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { runBlueprint } from "../packages/runtime-browser/runtime-browser.mjs";
import { assertEngine, REPO_ROOT, RUNTIME_DIR } from "./engine.mjs";

const SCRIPT = "scripts/convert-blueprints.mjs";
const wasm = readFileSync(join(RUNTIME_DIR, "veritas_engine.wasm"));

/** The parts of the repo that the script uses, with a source of their own. */
function copyRepo(t) {
  const root = mkdtempSync(join(tmpdir(), "leapter-convert-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "scripts"));
  mkdirSync(join(root, "packages"));
  for (const file of [SCRIPT, "scripts/engine.mjs"]) {
    cpSync(join(REPO_ROOT, file), join(root, file));
  }
  cpSync(join(REPO_ROOT, "leapter"), join(root, "leapter"), { recursive: true });
  cpSync(RUNTIME_DIR, join(root, "packages/runtime-browser"), {
    recursive: true,
    filter: (path) => !path.includes("node_modules"),
  });
  symlinkSync(join(REPO_ROOT, ".leapter-tools"), join(root, ".leapter-tools"));
  const source = join(root, "leapter/logic/pizza-pricing/pizza-pricing.logic.vts");
  const output = join(root, "web/public/blueprints/project.json");
  return {
    root,
    source,
    output,
    convert: () => spawnSync(process.execPath, [join(root, SCRIPT)], { encoding: "utf8" }),
    edit(from, to) {
      const text = readFileSync(source, "utf8");
      assert.ok(text.includes(from), `The source holds no ${from}`);
      writeFileSync(source, text.replace(from, to));
    },
  };
}

async function smallPizza(output) {
  const project = JSON.parse(readFileSync(output, "utf8"));
  const { outputData } = await runBlueprint(
    project,
    "calculatePizzaPrice",
    { pizzaSize: "small", toppings: [], crustType: "regular", dayOfWeek: "monday" },
    { wasm },
  );
  return outputData.totalPrice;
}

test("an edited source changes the price, a mistake keeps the last good file", async (t) => {
  const { convert, edit, output } = copyRepo(t);
  assert.equal(convert().status, 0);
  assert.equal(await smallPizza(output), 8);

  edit("basePrice = 8", "basePrice = 9");
  assert.equal(convert().status, 0);
  assert.equal(await smallPizza(output), 9);

  edit("basePrice = 9", "basePrice = = 9");
  const broken = convert();
  assert.equal(broken.status, 1);
  assert.match(broken.stderr, /pizza-pricing\.logic\.vts/);
  assert.match(broken.stderr, /did not compile/);
  assert.equal(await smallPizza(output), 9);
  assert.deepEqual(readdirSync(join(output, "..")), ["project.json"]);
});

test("the watcher compiles a saved source and survives a mistake", async (t) => {
  const { root, edit, output } = copyRepo(t);
  const child = spawn(process.execPath, [join(root, SCRIPT), "--watch"], { encoding: "utf8" });
  t.after(() => child.kill());
  let log = "";
  const waiting = new Set();
  for (const stream of [child.stdout, child.stderr]) {
    stream.on("data", (chunk) => {
      log += chunk;
      for (const check of waiting) check();
    });
  }
  const seen = (text) =>
    new Promise((resolve) => {
      const check = () => {
        if (!log.includes(text)) return;
        waiting.delete(check);
        log = "";
        resolve();
      };
      waiting.add(check);
      check();
    });

  await seen("Watching leapter/");
  edit("basePrice = 8", "basePrice = = 8");
  await seen("did not compile");
  edit("basePrice = = 8", "basePrice = 10");
  await seen("Compiled leapter/");
  assert.equal(await smallPizza(output), 10);
});

test("a missing or damaged engine stops the build before anything is written", (t) => {
  const { root, convert, output } = copyRepo(t);
  const engine = join(root, "packages/runtime-browser");
  assertEngine(engine);

  writeFileSync(join(engine, "wasm_exec.js"), "damaged");
  const damaged = convert();
  assert.equal(damaged.status, 1);
  assert.match(damaged.stderr, /wasm_exec\.js is not the pinned browser engine/);

  rmSync(join(engine, "veritas_engine.wasm"));
  const missing = convert();
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /veritas_engine\.wasm is missing/);
  assert.equal(existsSync(output), false);
});
