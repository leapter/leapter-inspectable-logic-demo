/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 *
 * The replay path itself is in pizza-pricing.test.mjs.
 * Run with Node 22.15 or later:
 * node --experimental-strip-types --test scripts/viewer.test.mjs
 */
import assert from "node:assert/strict";
import { test } from "node:test";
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
