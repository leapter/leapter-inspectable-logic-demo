#!/usr/bin/env node
/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 */

/**
 * Installs the pinned `leapter-lab` into `.leapter-tools/bin/` (gitignored,
 * about 160 MB). It needs `gh`, signed in with read access to leapter/genielabs.
 *
 * The pin is `.leapter-tools/cli-release.json`: one Leapter product release,
 * never the rolling `leapter-tools-latest`. A file runs only after three checks:
 *   1. the public key has the pinned fingerprint. The key comes from this
 *      machine (LEAPTER_CLI_PUBLIC_KEY, else ~/leapter-cli.pub), never from
 *      the download, so a changed download cannot bring its own key;
 *   2. the key accepts the signature of SHA256SUMS-cli. This is the check of
 *      `cosign verify-blob --key … --insecure-ignore-tlog=true`;
 *   3. SHA256SUMS-cli names the file exactly once, with its SHA-256.
 *
 * The language commands (validate, convert, runtime, …) stay on the combined CLI
 * in `.leapter-tools/cli/`. This script does not touch it.
 *
 * Usage (from the repo root): pnpm install-cli
 */

import { execFileSync } from "node:child_process";
import { createHash, verify } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const REPO_ROOT = fileURLToPath(new URL("..", import.meta.url));
export const TOOLS = ["leapter-lab", "leapter-cluster"];

const RELEASES = "leapter/genielabs";
const PLATFORMS = ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"];
const EXE = process.platform === "win32" ? ".exe" : "";

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

// Node resolves the module path through symlinks, but leaves argv[1] as invoked.
export function isMain(url) {
  const script = process.argv[1];
  return script && existsSync(script) && realpathSync(script) === fileURLToPath(url);
}

export function readPin(root = REPO_ROOT) {
  return JSON.parse(readFileSync(join(root, ".leapter-tools/cli-release.json"), "utf8"));
}

/** Where a tool is installed. There is no fallback to PATH or to the combined CLI. */
export function toolPath(tool, root = REPO_ROOT) {
  return join(root, ".leapter-tools/bin", `${tool}${EXE}`);
}

export function releaseFile(tool, version) {
  const platform = `${process.platform === "win32" ? "windows" : process.platform}-${process.arch}`;
  if (!PLATFORMS.includes(platform)) {
    throw new Error(`There is no ${tool} for ${platform}. Leapter builds it for ${PLATFORMS.join(", ")}.`);
  }
  return `${tool}-${version}-${platform}${EXE}`;
}

/** Throws unless `file` in `dir` is the file that the pinned key signed. */
export function verifyFile({ dir, file, publicKey, publicKeySha256 }) {
  if (sha256(publicKey) !== publicKeySha256) {
    throw new Error(`The public key has the fingerprint ${sha256(publicKey)}, expected ${publicKeySha256}.`);
  }
  const list = readFileSync(join(dir, "SHA256SUMS-cli"));
  const signature = Buffer.from(readFileSync(join(dir, "SHA256SUMS-cli.sig"), "utf8"), "base64");
  if (!verify("sha256", list, publicKey, signature)) {
    throw new Error("The signature of SHA256SUMS-cli is not valid.");
  }
  const entries = list.toString("utf8").split("\n").filter((line) => line.slice(64) === `  ${file}`);
  if (entries.length !== 1) {
    throw new Error(`SHA256SUMS-cli names ${file} ${entries.length} times, expected once.`);
  }
  if (sha256(readFileSync(join(dir, file))) !== entries[0].slice(0, 64)) {
    throw new Error(`The checksum of ${file} does not match SHA256SUMS-cli.`);
  }
}

/** Throws unless the program at `path` is the pinned build. `--version` prints `2.75.0 (9b2aee5, 2026-12-16)`. */
export function assertPinnedVersion(path, pin) {
  const printed = execFileSync(path, ["--version"], { encoding: "utf8" }).trim();
  const expected = `${pin.version} (${pin.commit.slice(0, 7)},`;
  if (!printed.startsWith(expected)) {
    throw new Error(`${path} is "${printed}", expected ${pin.version} (${pin.commit.slice(0, 7)}).`);
  }
  return printed;
}

function readPublicKey() {
  const path = process.env.LEAPTER_CLI_PUBLIC_KEY || join(homedir(), "leapter-cli.pub");
  if (!existsSync(path)) {
    throw new Error(
      `No public key at ${path}. Save Leapter's public key for the CLI there, as the page "Install the CLI" of the ` +
        "CLI guide shows, or set LEAPTER_CLI_PUBLIC_KEY to its path. Do not take it from the release.",
    );
  }
  return readFileSync(path);
}

export function install(tools, root = REPO_ROOT) {
  const pin = readPin(root);
  const publicKey = readPublicKey();
  const files = [...new Set(tools)].map((tool) => ({ tool, file: releaseFile(tool, pin.version) }));
  mkdirSync(join(root, ".leapter-tools/bin"), { recursive: true });
  // Beside the target, so that the rename below stays on one file system.
  const dir = mkdtempSync(join(root, ".leapter-tools/bin/.download-"));
  try {
    const patterns = [...files.map(({ file }) => file), "SHA256SUMS-cli", "SHA256SUMS-cli.sig"];
    console.log(`Downloading ${tools.join(" and ")} ${pin.version} from ${RELEASES}...`);
    execFileSync(
      "gh",
      ["release", "download", `v${pin.version}`, "--repo", RELEASES, "--dir", dir, ...patterns.flatMap((p) => ["--pattern", p])],
      { stdio: "inherit" },
    );
    // Every file is checked before the first one runs or is installed.
    for (const { file } of files) verifyFile({ dir, file, publicKey, publicKeySha256: pin.publicKeySha256 });
    for (const { tool, file } of files) {
      const checked = join(dir, file);
      chmodSync(checked, 0o755);
      const printed = assertPinnedVersion(checked, pin);
      renameSync(checked, toolPath(tool, root));
      console.log(`  ${toolPath(tool, root)}: ${printed}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function main(argv) {
  const unknown = argv.filter((arg) => !TOOLS.includes(arg));
  if (unknown.length > 0) {
    console.error(`usage: node scripts/install-cli.mjs [${TOOLS.join("] [")}]`);
    return 2;
  }
  try {
    install(argv.length > 0 ? argv : TOOLS);
    return 0;
  } catch (error) {
    console.error(`Nothing more was installed: ${error.message}`);
    return 1;
  }
}

if (isMain(import.meta.url)) process.exit(main(process.argv.slice(2)));
