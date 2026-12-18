"use client";

/**
 * Unified blueprint client that branches on the project's runtime mode:
 *
 *   - "local"  → execute in-browser via @leapter/runtime-browser. The
 *               compiled project is fetched from `/blueprints/project.json`,
 *               written there at build time by `pnpm convert:blueprints`.
 *               The trace viewer draws that same object.
 *   - "remote" → call Server Actions with complete project settings.
 *
 * Each function mirrors the corresponding Server Action's return shape
 * so component call sites can migrate without restructuring their state.
 */

import {
  describeBlueprint as describeInBrowser,
  runBlueprint as runInBrowser,
  type Project,
} from "@leapter/runtime-browser";

import {
  checkBlueprintConnection as checkRemote,
  describeBlueprint as describeRemote,
  executeBlueprint as executeRemote,
  fetchModelDefinition as fetchRemote,
} from "@/app/actions/blueprint";
import type { ConnectionStatus, ModelDefinition, TraceData } from "@leapter/client";

import { projectConfig } from "./project";
import { missingRemoteConfig, unconfiguredConnection } from "./remote-config";
import { getClientConfig, getProjectConfig } from "./runtime-config";

interface RuntimeContext {
  /** Project slug — used to look up the runtime mode in localStorage. */
  projectSlug: string;
  /** Project UUID — only needed for remote mode trace links and routing. */
  projectId?: string;
}

/**
 * In production the compiled project is fetched once. In dev every call
 * fetches it again, so a saved `.vts` shows up without a page refresh.
 * Unchanged content keeps its object: the engine links and the viewer draws
 * once for each object, not once for each run.
 */
let cachedProject: Promise<Project> | null = null;
let latest: { text: string; project: Project } | null = null;

async function loadProject(): Promise<Project> {
  if (process.env.NODE_ENV !== "production") {
    return fetchProject();
  }
  // Drop the memoized promise on failure so a transient error
  // (e.g. mid-deploy stale CDN cache) doesn't pin the page to a
  // broken state until a hard refresh.
  return (cachedProject ??= fetchProject().catch((err) => {
    cachedProject = null;
    throw err;
  }));
}

async function fetchProject(): Promise<Project> {
  const cacheMode =
    process.env.NODE_ENV === "production" ? "default" : "no-store";
  const res = await fetch("/blueprints/project.json", { cache: cacheMode }).catch(
    () => {
      throw new Error(
        "Could not reach the compiled blueprints. Check that the app is still running.",
      );
    },
  );
  if (!res.ok) {
    throw new Error(
      "The compiled blueprints are missing. " +
        "Run `pnpm convert:blueprints` to generate them.",
    );
  }
  const text = await res.text();
  if (latest?.text === text) return latest.project;
  const project = parseProject(text);
  latest = { text, project };
  return project;
}

function parseProject(text: string): Project {
  let project: Project | null = null;
  try {
    project = JSON.parse(text);
  } catch {
    // Reported below, like any other content that is no compiled project.
  }
  if (project?.version !== "3" || !Array.isArray(project.models)) {
    throw new Error(
      "The compiled blueprints are damaged or outdated. " +
        "Run `pnpm convert:blueprints` to generate them again.",
    );
  }
  return project;
}

// The engine runs a public function by its name and knows no slugs. The app's
// own blueprint is found by the id in `project.ts`, so a renamed function keeps
// working. Any other blueprint of the project is named by its function name.
function findFunction(project: Project, blueprintSlug: string) {
  const isMain = blueprintSlug === projectConfig.blueprintSlug;
  return project.models.find(
    (fn) =>
      fn.visibility === "public" &&
      (isMain ? fn.id === projectConfig.modelId : fn.name === blueprintSlug),
  );
}

async function loadFunction(blueprintSlug: string) {
  const project = await loadProject();
  const fn = findFunction(project, blueprintSlug);
  if (!fn) throw new Error(`Blueprint "${blueprintSlug}" not found.`);
  return { project, fn };
}

// ── Viewer payload (for the trace replay panel) ────────────────────────────

/** What `<leapter-logic-viewer>` takes as its `project` property. */
export interface ViewerProject {
  compiledProject: Project;
  app: { id: string; label: string; description?: string };
}

let lastRun: { runId: string; project: Project } | null = null;

/**
 * The project for the replay of `runId`. It is the object that run executed,
 * also when a `.vts` was saved in between. A compiled project names no Leapter
 * app, so the app's identity comes from `project.ts`.
 */
export async function loadViewerProject(runId?: string): Promise<ViewerProject> {
  const compiledProject =
    lastRun && lastRun.runId === runId ? lastRun.project : await loadProject();
  return {
    compiledProject,
    app: {
      id: projectConfig.projectId,
      label: compiledProject.project?.label ?? projectConfig.title,
      description: compiledProject.project?.description,
    },
  };
}

function isLocal(ctx: RuntimeContext): boolean {
  return getProjectConfig(ctx.projectSlug).mode === "local";
}

// ── Execution ──────────────────────────────────────────────────────────────

export type RunBlueprintResult =
  | {
      success: true;
      data: Record<string, unknown>;
      runId?: string;
      modelId?: string;
      traceData?: TraceData;
    }
  | {
      success: false;
      error: string;
      runId?: string;
      modelId?: string;
    };

export async function runBlueprint(
  ctx: RuntimeContext,
  blueprintSlug: string,
  input: Record<string, unknown>,
): Promise<RunBlueprintResult> {
  if (!isLocal(ctx)) {
    const config = getClientConfig(ctx.projectSlug);
    if (!config) return missingRemoteConfig;
    return executeRemote(blueprintSlug, input, config);
  }

  try {
    const { project, fn } = await loadFunction(blueprintSlug);
    const response = await runInBrowser(project, fn.name, input).catch((err) => {
      throw new Error(
        `The logic engine could not start. Reload the page to try again. (${errorText(err)})`,
      );
    });
    // A fault or a raised error is a result of the engine, not an exception.
    const [problem] = [...response.runtimeErrors, ...response.errorOutput];
    if (problem) {
      return {
        success: false,
        error: problem.detail || problem.title,
        runId: response.runId,
        modelId: fn.id,
      };
    }
    lastRun = { runId: response.runId, project };
    return {
      success: true,
      data: response.outputData,
      runId: response.runId,
      modelId: fn.id,
      // The browser runtime's TraceData shape matches what the HTTP
      // runtime returns; pass it through untyped so consumers don't
      // have to import two near-identical interfaces.
      traceData: response.traceData as unknown as TraceData,
    };
  } catch (err) {
    return { success: false, error: errorText(err) };
  }
}

function errorText(err: unknown): string {
  return err instanceof Error ? err.message : "Blueprint execution failed";
}

// ── Model definition (for the trace replay viewer) ─────────────────────────

export type ModelDefinitionResult =
  | { success: true; model: ModelDefinition }
  | { success: false; error: string };

export async function fetchModelDefinition(
  ctx: RuntimeContext,
  blueprintSlug: string,
): Promise<ModelDefinitionResult> {
  if (!isLocal(ctx)) {
    const config = getClientConfig(ctx.projectSlug);
    if (!config) return missingRemoteConfig;
    // Remote uses the model id. The server action also accepts a slug, for a
    // blueprint that `project.ts` does not name.
    const isMain = blueprintSlug === projectConfig.blueprintSlug;
    return fetchRemote(isMain ? projectConfig.modelId : blueprintSlug, config);
  }

  try {
    const { fn } = await loadFunction(blueprintSlug);
    return { success: true, model: fn as unknown as ModelDefinition };
  } catch (err) {
    return { success: false, error: errorText(err) };
  }
}

// ── Connection check (powers the BlueprintStatus banner) ───────────────────

export async function checkBlueprint(
  ctx: RuntimeContext,
  blueprintSlug: string,
): Promise<ConnectionStatus> {
  if (!isLocal(ctx)) {
    const config = getClientConfig(ctx.projectSlug);
    if (!config) return unconfiguredConnection();
    return checkRemote(blueprintSlug, config);
  }

  let project: Project;
  try {
    project = await loadProject();
  } catch (err) {
    return {
      reachable: false,
      blueprintFound: false,
      availableModels: [],
      resolvedUrl: "in-browser",
      error: errorText(err),
    };
  }
  return {
    reachable: true,
    blueprintFound: Boolean(findFunction(project, blueprintSlug)),
    availableModels: project.models
      .filter((fn) => fn.visibility === "public")
      .map((fn) => fn.name),
    resolvedUrl: "in-browser",
  };
}

// ── Input schema description (for form option enums) ───────────────────────

export type DescribeBlueprintResult =
  | { success: true; inputProperties: Record<string, unknown> }
  | { success: false; error: string };

export async function describeBlueprintInputs(
  ctx: RuntimeContext,
  blueprintSlug: string,
): Promise<DescribeBlueprintResult> {
  if (!isLocal(ctx)) {
    const config = getClientConfig(ctx.projectSlug);
    if (!config) return missingRemoteConfig;
    return describeRemote(blueprintSlug, config);
  }

  try {
    const { project, fn } = await loadFunction(blueprintSlug);
    const description = describeInBrowser(project, fn.name);
    const input = description.input as { properties?: Record<string, unknown> };
    return {
      success: true,
      inputProperties: input.properties ?? {},
    };
  } catch (err) {
    return { success: false, error: errorText(err) };
  }
}
