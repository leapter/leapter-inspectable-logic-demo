/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 *
 * Runs the compiled pizza project on the bundled browser engine: the prices of
 * every case in leapter/logic/pizza-pricing/tests, and the trace that Glass
 * Mode replays.
 *
 * After pnpm convert:blueprints, run with Node 22.15 or later:
 * node --experimental-strip-types --test scripts/pizza-pricing.test.mjs
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { describeBlueprint, runBlueprint } from "../packages/runtime-browser/runtime-browser.mjs";
import { projectConfig } from "../web/src/lib/project.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const json = (path) => JSON.parse(read(path));

// Node's fetch reads no file: URL, so the engine gets its module as bytes.
const engine = { wasm: read("packages/runtime-browser/veritas_engine.wasm") };
const FUNCTION = "calculatePizzaPrice";
const MODEL = "f1ae47d5-b5bf-427a-a964-b7d18bd86608";
const project = json("web/public/blueprints/project.json");
const { testCases } = json("leapter/logic/pizza-pricing/tests/pizza-pricing-core-rules.test.json");

async function run(input) {
  const result = await runBlueprint(project, FUNCTION, input, engine);
  assert.deepEqual([...result.errorOutput, ...result.runtimeErrors], []);
  return result;
}

// Every node below `value`, by its identifier.
function nodesById(value, nodes = new Map()) {
  if (value === null || typeof value !== "object") return nodes;
  if (typeof value.id === "string") nodes.set(value.id, value);
  for (const child of Object.values(value)) nodesById(child, nodes);
  return nodes;
}

// ── Identity ────────────────────────────────────────────────────────────────

test("the compiled project keeps the identifiers of the published demo", () => {
  assert.equal(project.version, "3");
  assert.equal(project.languageVersion, "0.13");
  assert.equal(project.project.label, "Pizza Pricing Calculator");
  // The identity of the Leapter project is for the viewer, not for the engine.
  const { leapFormat, project: identity } = json("leapter/leapter.project");
  assert.equal(leapFormat, 2);
  assert.equal(identity.id, projectConfig.projectId);
  for (const value of [identity.id, identity.identifier]) {
    assert.ok(!JSON.stringify(project).includes(value), `The compiled project holds ${value}`);
  }
  assert.deepEqual(Object.keys(project.project).sort(), ["description", "label"]);
  assert.deepEqual(
    project.models.map(({ id, name, label, visibility }) => ({ id, name, label, visibility })),
    [{ id: MODEL, name: FUNCTION, label: "Pizza Pricing", visibility: "public" }],
  );

  const { input, output } = project.models[0].logicFlow.variables;
  const names = (list) => Object.fromEntries(list.map(({ id, name }) => [name, id]));
  assert.deepEqual(names(input), {
    pizzaSize: "V-e17a8f35",
    toppings: "V-71a42cf4",
    crustType: "V-63a957c8",
    dayOfWeek: "V-b695d33a",
  });
  assert.deepEqual(names(output), {
    totalPrice: "V-b8d90c2d",
    basePrice: "V-b8af89ac",
    toppingsCost: "V-4e0f732e",
    crustUpcharge: "V-e4577814",
    subtotal: "V-47978c1c",
    dayMultiplier: "V-12218d57",
    weeklyPrices: "V-1ec82cf0",
  });

  const nodes = nodesById(project.models[0].logicFlow);
  for (const id of [
    "S-a4a04bf5", "D-d2efa8db", "C-2334a717", "V-0f578ca6", "C-8474764f", "V-9231c8e3",
    "C-e1365896", "V-3cd6f332", "E-74bd7981", "V-b5bc485d", "V-bb6e4287", "S-d6d0476a",
    "V-2076cd2e", "D-6af012e7", "C-36abe734", "V-269e0686", "V-55ca2d14", "S-6936b94e",
    "D-415f7db4", "C-cd34de13", "V-c579ea45", "C-4c4975f4", "V-cd49a018", "C-c2a66e6a",
    "V-ec7eea98", "C-d11eed9f", "V-8b9e5cae", "E-7b916754", "V-f5338388", "S-4041f465",
    "V-6cd4aa0b", "V-d34fed8e", "V-62da184c", "L-3609d93e", "X-683735a2", "R-6726d8e5",
    "V-b237fe18",
  ]) {
    assert.ok(nodes.has(id), `Missing node ${id}`);
  }
});

test("the form options come from the compiled project", () => {
  const { properties } = describeBlueprint(project, FUNCTION).input;
  assert.deepEqual(properties.pizzaSize.enum, ["small", "medium", "large"]);
  assert.deepEqual(properties.crustType.enum, ["thin", "regular", "stuffed"]);
  assert.equal(properties.dayOfWeek.enum.length, 7);
});

// ── Prices ──────────────────────────────────────────────────────────────────

test("all five price cases match their recorded results", async (t) => {
  assert.equal(testCases.length, 5);
  for (const { label, input, expectedOutput } of testCases) {
    await t.test(label, async () => {
      assert.deepEqual((await run(input)).outputData, expectedOutput);
    });
  }
});

// 16.50 x 1.15 is exactly 18.975. Binary fractions make it 18.974999... and
// round it down to 18.97. A price is decimal, so half a cent rounds up.
test("a 16.50 pizza costs 18.98 on Saturday and 14.85 on Wednesday", async () => {
  const pizza = { pizzaSize: "medium", toppings: ["basil"], crustType: "stuffed" };
  for (const [dayOfWeek, total] of [["wednesday", 14.85], ["saturday", 18.98]]) {
    const { outputData } = await run({ ...pizza, dayOfWeek });
    assert.equal(outputData.subtotal, 16.5);
    assert.equal(outputData.totalPrice, total);
    assert.equal(outputData.weeklyPrices[2], 14.85);
    assert.equal(outputData.weeklyPrices[5], 18.98);
  }
});

// ── Trace ───────────────────────────────────────────────────────────────────

const monday = {
  toppings: ["tomato", "mushroom"],
  crustType: "regular",
  dayOfWeek: "monday",
};

for (const { pizzaSize, total, base, branch, step, skipped } of [
  { pizzaSize: "medium", total: 15, base: 12, branch: "C-8474764f", step: "V-9231c8e3", skipped: "V-0f578ca6" },
  { pizzaSize: "small", total: 11, base: 8, branch: "C-2334a717", step: "V-0f578ca6", skipped: "V-9231c8e3" },
]) {
  test(`the ${pizzaSize} pizza for ${total} USD replays the steps that set its price`, async () => {
    const { outputData, traceData } = await run({ pizzaSize, ...monday });
    assert.equal(outputData.totalPrice, total);

    const { trace } = traceData;
    assert.ok(trace.every(({ modelId }) => modelId === MODEL));
    const nodes = nodesById(project.models[0].logicFlow);
    const unknown = trace.filter(({ nodeId }) => nodeId !== MODEL && !nodes.has(nodeId));
    assert.deepEqual(unknown, [], "The viewer cannot show a step that the project does not hold");

    // The steps in the order a viewer walks them. Sections come with their
    // steps, and only the branch that ran is there.
    const ids = trace.map(({ nodeId }) => nodeId);
    assert.equal(ids[0], MODEL);
    assert.ok(!ids.includes(skipped));
    const path = [
      "S-a4a04bf5", "D-d2efa8db", branch, step,
      "V-bb6e4287",
      "S-d6d0476a", "V-2076cd2e", "D-6af012e7",
      "V-55ca2d14",
      "S-6936b94e", "D-415f7db4", "E-7b916754", "V-f5338388",
      "S-4041f465", "V-6cd4aa0b", "V-d34fed8e", "V-62da184c", "L-3609d93e",
      "R-6726d8e5",
    ];
    assert.deepEqual(ids.filter((id, i) => path.includes(id) && ids.indexOf(id) === i), path);
    assert.equal(ids.filter((id) => id === "X-683735a2").length, 7, "One price for each weekday");
    assert.equal(ids.at(-1), "R-6726d8e5");

    // Each step lies inside the node that the source nests it in.
    const inside = (outer, inner) => nodesById(nodes.get(outer)).has(inner);
    assert.ok(inside("S-a4a04bf5", "D-d2efa8db"));
    assert.ok(inside("D-d2efa8db", branch));
    assert.ok(inside(branch, step));
    assert.ok(inside("L-3609d93e", "X-683735a2"));
    assert.ok(!inside("S-a4a04bf5", "V-bb6e4287"));

    // The values the viewer shows beside the selected step.
    const written = (id) =>
      trace
        .filter(({ nodeId }) => nodeId === id)
        .map(({ dataContext: { patch } }) =>
          Object.fromEntries(patch.map(({ path, value }) => [path.slice(1), value])),
        );
    assert.equal(written(step)[0].basePrice, base);
    assert.equal(written("V-bb6e4287")[0].toppingsCost, 3);
    assert.equal(written("V-55ca2d14")[0].subtotal, total);
    assert.equal(written("V-6cd4aa0b")[0].totalPrice, total);
    assert.deepEqual(written("X-683735a2").at(-1).weeklyPrices, outputData.weeklyPrices);
  });
}
