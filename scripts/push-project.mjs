#!/usr/bin/env node
/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 */

/**
 * Pushes the project in `leapter/` to one Lab workspace with the pinned
 * `leapter-lab`.
 *
 * The Lab and the workspace must be named, by option or by variable. A push
 * into a workspace that does not have the project yet creates a copy there, so
 * this script never lets the saved sign-in or a default choose the target.
 *
 * Usage (from the repo root):
 *   pnpm push --lab <url> --space <slug|id>
 *
 * LEAPTER_LAB_URL and LEAPTER_SPACE stand in for the options.
 */

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { assertPinnedVersion, readPin, REPO_ROOT, toolPath } from "./install-cli.mjs";

const USAGE = "usage: pnpm push --lab <url> --space <slug|id>";

export function pushProject(argv, { root = REPO_ROOT, env = process.env } = {}) {
  let parsed;
  try {
    parsed = parseArgs({
      args: argv.filter((arg) => arg !== "--"),
      options: { lab: { type: "string" }, space: { type: "string" } },
    });
  } catch (error) {
    console.error(`${error.message}\n${USAGE}`);
    return 2;
  }
  const lab = (parsed.values.lab ?? env.LEAPTER_LAB_URL ?? "").trim();
  const space = (parsed.values.space ?? env.LEAPTER_SPACE ?? "").trim();
  if (!lab || !space) {
    console.error(`Name the Lab and the workspace. Nothing was pushed.\n${USAGE}`);
    return 2;
  }

  const leapterLab = toolPath("leapter-lab", root);
  try {
    if (!existsSync(leapterLab)) throw new Error(`${leapterLab} is missing.`);
    assertPinnedVersion(leapterLab, readPin(root));
  } catch (error) {
    console.error(`${error.message}\nRun \`pnpm install-cli\`. Nothing was pushed.`);
    return 1;
  }

  console.log(`Pushing leapter/ to ${lab}, workspace ${space}`);
  const { status, error } = spawnSync(leapterLab, ["push", "--lab", lab, "--space", space], {
    cwd: join(root, "leapter"),
    stdio: "inherit",
    env,
  });
  if (error) console.error(error.message);
  return status ?? 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(pushProject(process.argv.slice(2)));
