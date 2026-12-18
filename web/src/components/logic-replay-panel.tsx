"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, X } from "lucide-react";
import Image from "next/image";
import {
  fetchModelDefinition,
  loadViewerProject,
  type ViewerProject,
} from "@/lib/runtime";
import { loadViewerScript } from "@/lib/load-viewer";
import { buildModelInvocation } from "@/lib/viewer-types";
import { useRuntimeStore } from "@/lib/runtime-config";
import { LogicViewerEmbed } from "./logic-viewer-embed";
import type { TraceData } from "@leapter/client";

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

interface LogicReplayPanelProps {
  projectSlug: string;
  /** Blueprint slug - used to fetch the model in remote mode. */
  blueprintSlug: string;
  runId: string | undefined;
  modelId: string | undefined;
  localProjectId?: string;
  traceData: TraceData | undefined;
  inputData: Record<string, unknown> | undefined;
  outputData: Record<string, unknown> | undefined;
  onClose?: () => void;
}

export function LogicReplayPanel({
  projectSlug,
  blueprintSlug,
  runId,
  modelId,
  localProjectId,
  traceData,
  inputData,
  outputData,
  onClose,
}: LogicReplayPanelProps) {
  const [modelJson, setModelJson] = useState<string | null>(null);
  const [project, setProject] = useState<ViewerProject | null>(null);
  const [viewerReady, setViewerReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);
  const [fading, setFading] = useState(false);
  const loadedForModel = useRef<string | null>(null);
  const prevRunId = useRef<string | undefined>(undefined);
  const runtimeMode = useRuntimeStore(
    (s) => s.configs[projectSlug]?.mode ?? "local",
  );

  // Shade out / shade in on every new run after the first — the trace
  // attribute updates while the viewer is dim, then fades back to full
  // opacity, so the user sees the update as a deliberate transition
  // instead of a jarring snap.
  useEffect(() => {
    const prev = prevRunId.current;
    prevRunId.current = runId;
    if (!runId || !viewerReady) return;
    if (prev === undefined || prev === runId) return;

    setFading(true);
    const t = setTimeout(() => setFading(false), 220);
    return () => clearTimeout(t);
  }, [runId, viewerReady]);

  // Load the viewer bundle + payload. In production, fetch once per
  // modelId — new runs against the same model reuse the mounted viewer
  // and only the `trace` attribute changes, so the viewer's internal
  // state stays intact across recalcs. In development, refetch on every
  // new run (keyed by runId) so edits to the `.vts` source show up in
  // the viewer without a page refresh; the viewer stays mounted across
  // refetches so only the payload attribute swaps.
  //
  // Local mode feeds the compiled project that the run executed, so the
  // viewer can resolve cross-blueprint trace references. Remote mode
  // only has the single model definition reachable through the runtime
  // API, so it falls back to single-blueprint mode.
  useEffect(() => {
    if (!modelId) return;
    const isDev = process.env.NODE_ENV !== "production";
    const cacheKey = `${modelId}:${isDev ? runId : ""}:${retry}`;
    if (loadedForModel.current === cacheKey) return;
    loadedForModel.current = cacheKey;

    setLoading(true);
    setLoadError(null);

    const payloadPromise =
      runtimeMode === "local"
        ? loadViewerProject(runId).then((p) => ({
            kind: "project" as const,
            value: p,
          }))
        : fetchModelDefinition(
            { projectSlug, projectId: localProjectId },
            blueprintSlug,
          ).then((r) =>
            r.success
              ? { kind: "model" as const, value: r.model }
              : { kind: "error" as const, value: r.error },
          );

    Promise.all([loadViewerScript(), payloadPromise])
      .then(([, payload]) => {
        if (loadedForModel.current !== cacheKey) return;
        if (payload.kind === "error") {
          setLoadError(payload.value);
          return;
        }
        if (payload.kind === "project") {
          // The viewer redraws for each new object, so keep the old one while
          // the runs execute the same project.
          const next = payload.value;
          setProject((shown) =>
            shown?.compiledProject === next.compiledProject ? shown : next,
          );
          setModelJson(null);
        } else {
          setModelJson(utf8ToBase64(JSON.stringify(payload.value)));
          setProject(null);
        }
        setViewerReady(true);
      })
      .catch((err: unknown) => {
        if (loadedForModel.current !== cacheKey) return;
        setLoadError(err instanceof Error ? err.message : "Failed to load viewer");
      })
      .finally(() => {
        if (loadedForModel.current === cacheKey) setLoading(false);
      });
  }, [modelId, runId, blueprintSlug, projectSlug, localProjectId, runtimeMode, retry]);

  const traceAttr =
    viewerReady && inputData && outputData && runId && traceData
      ? utf8ToBase64(
          JSON.stringify(
            buildModelInvocation({
              runId,
              input: inputData,
              output: outputData,
              traceData,
            }),
          ),
        )
      : null;

  const hasRun = Boolean(runId && modelId && traceData);

  return (
    <div
      className="
        flex h-full flex-col overflow-hidden rounded-xl
        bg-gradient-to-br from-[#FA4B00]/[0.04] via-[#B379FF]/[0.04] to-[#B379FF]/[0.02]
        border border-[#FA4B00]/15
      "
    >
      <div className="flex items-center gap-3 border-b border-border/40 bg-background/60 px-5 py-3 backdrop-blur-sm">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FA4B00]/15 to-[#B379FF]/15 shrink-0">
          <Image
            src="/leapter-logo-icon.svg"
            alt=""
            width={18}
            height={18}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground">
            No black box. Every step is auditable.
          </p>
          <p className="text-xs text-muted-foreground">
            {hasRun
              ? "This is the logic that produced your result."
              : "Submit the form to see the trace highlight the active path."}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            aria-label="Close logic panel"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="relative flex-1 bg-white min-h-[500px]">
        {loadError && (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive max-w-sm">
              <p role="alert">Could not load the logic viewer. {loadError}</p>
              <button
                type="button"
                className="mt-2 font-medium underline"
                onClick={() => setRetry((value) => value + 1)}
              >
                Retry
              </button>
              {retry > 0 && (
                <button
                  type="button"
                  className="ml-4 mt-2 font-medium underline"
                  onClick={() => window.location.reload()}
                >
                  Reload page and reset form
                </button>
              )}
            </div>
          </div>
        )}

        {!modelId && !loading && !loadError && (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <p className="text-sm text-muted-foreground max-w-sm text-center">
              Fill in the form and calculate a premium — the diagram will load here with the executed path highlighted.
            </p>
          </div>
        )}

        {loading && !viewerReady && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-muted-foreground">
              <Loader2 className="h-7 w-7 animate-spin" />
              <p className="text-sm">Loading blueprint viewer...</p>
            </div>
          </div>
        )}

        {viewerReady && (modelJson || project) && (
          <div
            className="absolute inset-0 transition-[opacity,transform] duration-[220ms] ease-out will-change-[opacity,transform]"
            style={{
              opacity: fading ? 0.15 : 1,
              transform: fading ? "scale(0.995)" : "scale(1)",
            }}
          >
            <LogicViewerEmbed
              modelJson={modelJson ?? undefined}
              project={project ?? undefined}
              initialBlueprint={project ? modelId : undefined}
              traceJson={traceAttr ?? undefined}
              autoMaximize={project ? true : undefined}
              autoplay={false}
            />
          </div>
        )}
      </div>
    </div>
  );
}
