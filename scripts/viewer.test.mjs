/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 *
 * After pnpm build, run with Node 22.15 or later:
 * node --experimental-strip-types --test scripts/viewer.test.mjs
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runBlueprint } from "../packages/runtime-browser/runtime-browser.mjs";
import { createViewerLoader } from "../web/src/lib/load-viewer.ts";

const hosted = "https://lab.leapter.com/viewer/leapter-blueprint-viewer.esm.js";
const local = "/vendor/leapter-viewer/leapter-blueprint-viewer.esm.js";

function registry(t) {
  const elements = new Map();
  globalThis.customElements = elements;
  t.after(() => delete globalThis.customElements);
  return () => elements.set("leapter-logic-viewer", class Viewer {});
}

test("concurrent panels share one hosted import and reuse its registration", async (t) => {
  const register = registry(t);
  const calls = [];
  const load = createViewerLoader(async (url) => {
    calls.push(url);
    await Promise.resolve();
    register();
  });
  const first = load();
  assert.equal(first, load());
  await first;
  await load();
  assert.deepEqual(calls, [hosted]);
});

test("a failed module graph falls back once and a failed pair can retry", async (t) => {
  const register = registry(t);
  const calls = [];
  const load = createViewerLoader(async (url) => {
    calls.push(url);
    if (url === local + "?retry=1") register();
    else throw new Error("Missing chunk");
  });
  await assert.rejects(load(), /Neither the hosted nor the local viewer/);
  await load();
  assert.deepEqual(calls, [hosted, local, hosted + "?retry=1", local + "?retry=1"]);
});

test("a stalled hosted import cannot block the local viewer", async (t) => {
  const register = registry(t);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const calls = [];
  const load = createViewerLoader((url) => {
    calls.push(url);
    if (url === hosted) return new Promise(() => {});
    register();
    return Promise.resolve();
  });
  const ready = load();
  t.mock.timers.tick(15_000);
  await ready;
  assert.deepEqual(calls, [hosted, local]);
});

test("both timeouts settle even if neither module finishes", async (t) => {
  registry(t);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const load = createViewerLoader(() => new Promise(() => {}));
  const failed = assert.rejects(load(), /Neither the hosted nor the local viewer/);
  t.mock.timers.tick(15_000);
  await new Promise((resolve) => setImmediate(resolve));
  t.mock.timers.tick(15_000);
  await failed;
});

test("changing pizza size changes the built model's price and replay path", async () => {
  const dir = new URL("../web/public/blueprints/", import.meta.url);
  const read = (file) => JSON.parse(readFileSync(new URL(file, dir), "utf8"));
  const manifest = read("manifest.json");
  const entry = manifest.blueprints.find((b) => b.slug === "pizza-pricing");
  assert.ok(entry, "Missing pizza-pricing blueprint");
  const model = read(entry.jsonPath ?? `${entry.slug}.json`);
  assert.equal(model.id, entry.modelId);
  const project = { manifest, models: { [entry.slug]: model } };

  // Same controls as the demo on Monday, changing just the size.
  for (const [pizzaSize, total, priceStep] of [
    ["medium", 15, "V-9231c8e3"],
    ["small", 11, "V-0f578ca6"],
  ]) {
    const result = await runBlueprint(project, entry.slug, {
      pizzaSize,
      toppings: ["tomato", "mushroom"],
      crustType: "regular",
      dayOfWeek: "monday",
    });
    assert.equal(result.outputData.totalPrice, total);
    const { trace } = result.traceData;
    assert.equal(trace.length, 29);
    assert.ok(trace.every((step) => step.modelId === model.id));
    assert.equal(trace[3].nodeId, priceStep);
    assert.equal(trace[4].nodeId, "V-bb6e4287");
    assert.equal(trace.at(-1).nodeId, "R-6726d8e5");
  }
});
