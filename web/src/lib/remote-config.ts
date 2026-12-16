import type { ConnectionStatus } from "@leapter/client";

export function hasCredentials(url?: string, apiKey?: string): boolean {
  if (typeof url !== "string" || typeof apiKey !== "string" || !apiKey.trim()) {
    return false;
  }
  try {
    const { protocol } = new URL(url);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}

export const missingRemoteConfig = {
  success: false,
  error: "Remote execution requires a runtime URL and API key.",
} as const;

export function unconfiguredConnection(): ConnectionStatus {
  return {
    reachable: false,
    blueprintFound: false,
    availableModels: [],
    resolvedUrl: "",
    error: missingRemoteConfig.error,
  };
}
