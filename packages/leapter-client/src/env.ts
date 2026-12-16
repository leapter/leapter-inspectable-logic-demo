import type { LeapterClientConfig } from "./types";

/** Server-side configuration for callers without a project override. */
export function configFromEnv(): LeapterClientConfig | undefined {
  const runtimeUrl = process.env.LEAPTER_RUNTIME_URL?.trim();
  if (!runtimeUrl) return undefined;
  return { runtimeUrl, apiKey: process.env.LEAPTER_API_KEY };
}
