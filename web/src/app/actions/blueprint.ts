"use server";

import {
  createLeapterClient,
  configFromEnv,
  discoverRuntime,
  LeapterError,
  type LeapterClientConfig,
  type ConnectionStatus,
  type DiscoveryResult,
} from "@leapter/client";
import {
  hasCredentials,
  missingRemoteConfig,
  unconfiguredConnection,
} from "@/lib/remote-config";

function remoteClient(config = configFromEnv()) {
  if (!config || !hasCredentials(config.runtimeUrl, config.apiKey)) return;
  return createLeapterClient(config);
}

/**
 * Generic blueprint execution action.
 */
export async function executeBlueprint(
  modelSlug: string,
  input: Record<string, unknown>,
  config?: LeapterClientConfig,
) {
  const client = remoteClient(config);
  if (!client) return missingRemoteConfig;
  try {
    const result = await client.run(modelSlug, input);
    return {
      success: true as const,
      data: result.outputData,
      runId: result.runId,
      modelId: result.modelId,
      traceData: result.traceData,
    };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error ? error.message : "Blueprint execution failed",
      runId: error instanceof LeapterError ? error.runId : undefined,
      modelId: error instanceof LeapterError ? error.modelId : undefined,
    };
  }
}

/**
 * Check if a blueprint is reachable on the given runtime.
 */
export async function checkBlueprintConnection(
  modelSlug: string,
  config?: LeapterClientConfig,
): Promise<ConnectionStatus> {
  const client = remoteClient(config);
  if (!client) return unconfiguredConnection();
  return client.checkConnection(modelSlug);
}

/**
 * Fetch the parsed model JSON from the runtime.
 * Needed by the logic viewer to render the blueprint diagram.
 */
export async function fetchModelDefinition(
  modelId: string,
  config?: LeapterClientConfig,
) {
  const client = remoteClient(config);
  if (!client) return missingRemoteConfig;
  try {
    const model = await client.getModel(modelId);
    return { success: true as const, model };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error ? error.message : "Failed to fetch model",
    };
  }
}

/**
 * Fetch the OpenAPI spec from the runtime and extract the input schema
 * properties for a given blueprint (enum values, types, descriptions).
 */
export async function describeBlueprint(
  blueprintSlug: string,
  config?: LeapterClientConfig,
) {
  const client = remoteClient(config);
  if (!client) return missingRemoteConfig;
  try {
    const spec = (await client.describe()) as {
      components?: {
        schemas?: Record<string, { properties?: Record<string, unknown> }>;
      };
    };
    const schemas = spec?.components?.schemas ?? {};
    const inputKey = `${blueprintSlug.replace(/-/g, "_")}_Input`;
    const inputSchema = schemas[inputKey];
    return {
      success: true as const,
      inputProperties: inputSchema?.properties ?? {},
    };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error ? error.message : "Failed to fetch schema",
    };
  }
}

/**
 * Discover remote runtime endpoint from a Lab URL + API key.
 */
export async function discoverRemote(
  labUrl: string,
  apiKey: string,
): Promise<DiscoveryResult> {
  if (!hasCredentials(labUrl, apiKey)) {
    return { success: false, error: "Discovery requires a Lab URL and API key." };
  }
  return discoverRuntime({ labUrl, apiKey });
}
