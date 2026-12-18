/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 *
 * After pnpm build, run with Node 22.15 or later:
 * node --experimental-strip-types --test scripts/runtime.test.mjs
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import { basename } from "node:path";
import { test } from "node:test";

// Resolve the app's TypeScript aliases and extensionless imports like Next.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) {
      specifier = new URL(`../web/src/${specifier.slice(2)}.ts`, import.meta.url).href;
    } else if (context.parentURL?.endsWith(".ts") && specifier.startsWith("./")) {
      specifier += ".ts";
    }
    return next(specifier, context);
  },
});

// Keep the persisted store isolated from any host-provided storage.
Object.defineProperty(globalThis, "localStorage", {
  value: { getItem: () => null, setItem() {} },
});

const actions = await import("../web/src/app/actions/blueprint.ts");
const runtime = await import("../web/src/lib/runtime.ts");
const { projectConfig } = await import("../web/src/lib/project.ts");
const { useRuntimeStore } = await import("../web/src/lib/runtime-config.ts");
const slug = "pizza-pricing";
const ctx = { projectSlug: slug };
const remote = { runtimeUrl: "https://runtime.example/project", apiKey: "override" };

function stubRuntime(t) {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, init) => {
    calls.push([init.method ?? "GET", url, init.headers?.["X-API-Key"]]);
    if (url.endsWith("/cli/connect")) {
      return Response.json({
        appspace: "space",
        projects: [{ projectId: "project" }],
        endpoints: { runtime: "https://runtime.example" },
      });
    }
    if (url.endsWith("/openapi")) {
      return Response.json({
        paths: { "/models/pizza-id/runs": { post: { operationId: slug } } },
        components: { schemas: { pizza_pricing_Input: { properties: { size: {} } } } },
      });
    }
    if (url.endsWith("/runs")) {
      return Response.json({ outputData: { ok: true } }, { headers: { "X-Run-Id": "run" } });
    }
    return Response.json({ id: "pizza-id" });
  });
  return calls;
}

function setEnvironment(t, url, key) {
  const previous = process.env;
  t.after(() => useRuntimeStore.setState({ configs: {} }));
  process.env = { ...previous };
  delete process.env.LEAPTER_RUNTIME_URL;
  delete process.env.LEAPTER_API_KEY;
  if (url !== undefined) process.env.LEAPTER_RUNTIME_URL = url;
  if (key !== undefined) process.env.LEAPTER_API_KEY = key;
  t.after(() => { process.env = previous; });
}

async function expectUnconfigured(config) {
  for (const result of [
    await actions.executeBlueprint(slug, {}, config),
    await actions.fetchModelDefinition(slug, config),
    await actions.describeBlueprint(slug, config),
  ]) {
    assert.equal(result.success, false);
    assert.match(result.error, /runtime URL and API key/);
  }
  const status = await actions.checkBlueprintConnection(slug, config);
  assert.equal(status.reachable, false);
  assert.equal(status.resolvedUrl, "");
}

const monday = {
  pizzaSize: "medium",
  toppings: ["tomato", "mushroom"],
  crustType: "regular",
  dayOfWeek: "monday",
};

/** Serves web/public, and the engine from beside the runtime bundle. `replace` maps a path to another answer. */
function stubLocalFiles(t, replace = {}) {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    const path = String(url).startsWith("file:") ? basename(String(url)) : String(url);
    calls.push(path);
    if (replace[path]) return replace[path]();
    const file = path.startsWith("/")
      ? new URL(`../web/public${path}`, import.meta.url)
      : new URL(`../packages/runtime-browser/${path}`, import.meta.url);
    const type = path.endsWith(".wasm") ? "application/wasm" : "application/json";
    return new Response(await readFile(file), { headers: { "content-type": type } });
  });
  return { calls, replace };
}

// The engine starts once for each page, so this test comes before the first run.
test("a missing or damaged engine is a clear error and the next run can recover", async (t) => {
  const { replace } = stubLocalFiles(t);
  for (const response of [
    () => new Response("Not found", { status: 404 }),
    () => new Response("damaged", { headers: { "content-type": "application/wasm" } }),
  ]) {
    replace["veritas_engine.wasm"] = response;
    const failed = await runtime.runBlueprint(ctx, slug, monday);
    assert.equal(failed.success, false);
    assert.match(failed.error, /^The logic engine could not start\. Reload the page/);
  }
  delete replace["veritas_engine.wasm"];
  assert.equal((await runtime.runBlueprint(ctx, slug, monday)).data.totalPrice, 15);
});

test("local execution only fetches the built blueprints, even with a server environment", async (t) => {
  setEnvironment(t, remote.runtimeUrl, remote.apiKey);
  const { calls } = stubLocalFiles(t);
  const result = await runtime.runBlueprint(ctx, slug, monday);
  assert.equal(result.data.totalPrice, 15);
  const status = await runtime.checkBlueprint(ctx, slug);
  assert.equal(status.resolvedUrl, "in-browser");
  assert.equal(status.blueprintFound, true);
  const { inputProperties } = await runtime.describeBlueprintInputs(ctx, slug);
  assert.deepEqual(Object.keys(inputProperties), Object.keys(monday));
  assert.deepEqual([...new Set(calls)], ["/blueprints/project.json"]);
});

test("the viewer gets the very project that the run executed", async (t) => {
  const { replace } = stubLocalFiles(t);
  const first = await runtime.runBlueprint(ctx, slug, monday);
  const shown = await runtime.loadViewerProject(first.runId);
  assert.equal(shown.app.id, projectConfig.projectId);
  assert.ok(shown.compiledProject.models.some(({ id }) => id === first.modelId));

  // Unchanged content keeps its object, so engine and viewer do no work twice.
  const second = await runtime.runBlueprint(ctx, slug, monday);
  const again = await runtime.loadViewerProject(second.runId);
  assert.equal(again.compiledProject, shown.compiledProject);

  // A source saved after the run does not change the replay of that run.
  const edited = structuredClone(shown.compiledProject);
  edited.models[0].label = "Edited";
  replace["/blueprints/project.json"] = () => Response.json(edited);
  assert.equal(
    (await runtime.loadViewerProject(second.runId)).compiledProject,
    shown.compiledProject,
  );
  const third = await runtime.runBlueprint(ctx, slug, monday);
  const { compiledProject } = await runtime.loadViewerProject(third.runId);
  assert.equal(compiledProject.models[0].label, "Edited");
});

test("missing or damaged compiled blueprints name the command that repairs them", async (t) => {
  const { replace } = stubLocalFiles(t);
  for (const [response, message] of [
    [() => new Response("Not found", { status: 404 }), /missing.*pnpm convert:blueprints/],
    [() => new Response('{"version":"3","mod'), /damaged or outdated.*pnpm convert:blueprints/],
    [() => Response.json({ version: "2", models: {} }), /damaged or outdated.*pnpm convert:blueprints/],
    [() => Promise.reject(new TypeError("Failed to fetch")), /Could not reach the compiled blueprints/],
  ]) {
    replace["/blueprints/project.json"] = response;
    const run = await runtime.runBlueprint(ctx, slug, monday);
    assert.equal(run.success, false);
    assert.match(run.error, message);
    const status = await runtime.checkBlueprint(ctx, slug);
    assert.equal(status.reachable, false);
    assert.match(status.error, message);
    await assert.rejects(runtime.loadViewerProject("unknown"), message);
  }
  delete replace["/blueprints/project.json"];
  assert.equal((await runtime.runBlueprint(ctx, slug, monday)).data.totalPrice, 15);
});

test("missing or incomplete environment makes no requests", async (t) => {
  const calls = stubRuntime(t);
  setEnvironment(t);
  await expectUnconfigured();
  process.env.LEAPTER_API_KEY = "key";
  await expectUnconfigured();
  process.env.LEAPTER_RUNTIME_URL = remote.runtimeUrl;
  delete process.env.LEAPTER_API_KEY;
  await expectUnconfigured();
  assert.deepEqual(calls, []);
});

test("incomplete overrides never use the environment, local blueprints or discovery", async (t) => {
  const calls = stubRuntime(t);
  setEnvironment(t, "https://env.example/project", "env-key");
  for (const [remoteUrl, apiKey] of [
    ["", ""],
    [" ", "key"],
    ["invalid", "key"],
    ["ftp://runtime.example", "key"],
    [remote.runtimeUrl, "  "],
  ]) {
    await expectUnconfigured({ runtimeUrl: remoteUrl, apiKey });
    assert.equal((await actions.discoverRemote(remoteUrl, apiKey)).success, false);
    useRuntimeStore.setState({ configs: { [slug]: { mode: "remote", remoteUrl, apiKey } } });
    assert.equal((await runtime.runBlueprint(ctx, slug, {})).success, false);
    assert.equal((await runtime.describeBlueprintInputs(ctx, slug)).success, false);
    assert.equal((await runtime.fetchModelDefinition(ctx, slug)).success, false);
    assert.equal((await runtime.checkBlueprint(ctx, slug)).reachable, false);
  }
  assert.deepEqual(calls, []);
});

test("explicit discovery uses the supplied Lab URL and key", async (t) => {
  const calls = stubRuntime(t);
  const result = await actions.discoverRemote("https://lab.example", "lab-key");
  assert.equal(result.runtimeUrl, "https://runtime.example/api/v1/space/project");
  assert.deepEqual(calls, [["POST", "https://lab.example/api/v1/cli/connect", "lab-key"]]);
});

test("complete overrides take precedence and omitted config uses the server environment", async (t) => {
  const calls = stubRuntime(t);
  const envUrl = "https://env.example/project";
  setEnvironment(t, envUrl, "env-key");
  useRuntimeStore.setState({
    configs: {
      [slug]: { mode: "remote", remoteUrl: remote.runtimeUrl, apiKey: remote.apiKey },
    },
  });
  const result = await runtime.runBlueprint(ctx, slug, {});
  assert.equal(result.runId, "run");
  assert.deepEqual(result.data, { ok: true });
  assert.equal((await actions.fetchModelDefinition(slug, remote)).model.id, "pizza-id");
  assert.equal((await actions.checkBlueprintConnection(slug)).blueprintFound, true);
  assert.deepEqual((await actions.describeBlueprint(slug)).inputProperties, { size: {} });
  assert.deepEqual(calls, [
    ["GET", remote.runtimeUrl + "/openapi", remote.apiKey],
    ["POST", remote.runtimeUrl + "/models/pizza-id/runs", remote.apiKey],
    ["GET", remote.runtimeUrl + "/models/pizza-id", remote.apiKey],
    ["GET", envUrl + "/openapi", "env-key"],
    ["GET", envUrl + "/openapi", "env-key"],
  ]);
});
