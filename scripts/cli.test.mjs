/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 */

/**
 * Selftest for install-cli.mjs and push-project.mjs. Needs no network, no Lab
 * and no real leapter-lab: every test works in a temporary folder with its own
 * key pair and a stand-in program. Runs on macOS and Linux:
 *   node --test scripts/cli.test.mjs
 */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash, generateKeyPairSync, sign } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { install, releaseFile, toolPath, verifyFile } from "./install-cli.mjs";
import { pushProject } from "./push-project.mjs";

const VERSION = "1.2.3";
const COMMIT = "abcdef0123456789abcdef0123456789abcdef01";
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

function tempDir(t) {
  const dir = mkdtempSync(join(tmpdir(), "leapter-cli-test-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function keyPair() {
  const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  return { publicKey: Buffer.from(publicKey.export({ type: "spki", format: "pem" })), privateKey };
}

/** A program that prints the version, and for any other call appends folder and arguments to `log`. */
function program(log, { version = VERSION, exitIn = "" } = {}) {
  return `#!/bin/sh
if [ "$1" = "--version" ]; then echo "${version} (${COMMIT.slice(0, 7)}, 2026-01-01)"; exit 0; fi
echo "$(basename "$PWD") $*" >> "${log}"
[ "$(basename "$PWD")" != "${exitIn}" ] || exit 3
`;
}

/** A folder with one signed release: the program, the checksum list and its signature. */
function signedRelease(dir, { file, body, privateKey }) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, file), body);
  const list = `${sha256(body)}  ${file}\n${"0".repeat(64)}  ${file}.other\n`;
  writeFileSync(join(dir, "SHA256SUMS-cli"), list);
  writeFileSync(join(dir, "SHA256SUMS-cli.sig"), sign("sha256", Buffer.from(list), privateKey).toString("base64"));
}

test("verifyFile accepts the signed file and refuses each kind of change", (t) => {
  const dir = tempDir(t);
  const { publicKey, privateKey } = keyPair();
  const check = { dir, file: "tool", publicKey, publicKeySha256: sha256(publicKey) };
  const reset = () => signedRelease(dir, { file: "tool", body: "program", privateKey });

  reset();
  verifyFile(check);

  writeFileSync(join(dir, "tool"), "changed");
  assert.throws(() => verifyFile(check), /checksum of tool does not match/);

  reset();
  writeFileSync(join(dir, "SHA256SUMS-cli"), `${sha256("changed")}  tool\n`);
  assert.throws(() => verifyFile(check), /signature of SHA256SUMS-cli is not valid/);

  // A download that brings its own key and signature is refused by the fingerprint.
  const other = keyPair();
  signedRelease(dir, { file: "tool", body: "changed", privateKey: other.privateKey });
  assert.throws(() => verifyFile({ ...check, publicKey: other.publicKey }), /fingerprint/);

  reset();
  assert.throws(() => verifyFile({ ...check, file: "absent" }), /names absent 0 times/);
});

/** A root with the pin, and a `gh` on PATH that hands out the files of `release`. */
function installFixture(t, { version = VERSION, tamper = false } = {}) {
  const root = tempDir(t);
  const { publicKey, privateKey } = keyPair();
  const file = releaseFile("leapter-lab", VERSION);
  const release = join(root, "release");
  signedRelease(release, { file, body: program(join(root, "log"), { version }), privateKey });
  if (tamper) writeFileSync(join(release, file), program(join(root, "log")) + "echo changed\n");

  mkdirSync(join(root, ".leapter-tools"));
  const pin = { version: VERSION, commit: COMMIT, publicKeySha256: sha256(publicKey) };
  writeFileSync(join(root, ".leapter-tools/cli-release.json"), JSON.stringify(pin));
  writeFileSync(join(root, "key.pub"), publicKey);

  // `gh release download v<version> --repo <repo> --dir <dir> ...`
  mkdirSync(join(root, "fake"));
  writeFileSync(join(root, "fake/gh"), `#!/bin/sh\necho "$3" > "${root}/tag"\ncp "${release}"/* "$7"/\n`, { mode: 0o755 });

  const before = { PATH: process.env.PATH, LEAPTER_CLI_PUBLIC_KEY: process.env.LEAPTER_CLI_PUBLIC_KEY };
  process.env.PATH = `${join(root, "fake")}:${process.env.PATH}`;
  process.env.LEAPTER_CLI_PUBLIC_KEY = join(root, "key.pub");
  t.after(() => {
    process.env.PATH = before.PATH;
    if (before.LEAPTER_CLI_PUBLIC_KEY === undefined) delete process.env.LEAPTER_CLI_PUBLIC_KEY;
    else process.env.LEAPTER_CLI_PUBLIC_KEY = before.LEAPTER_CLI_PUBLIC_KEY;
  });
  return root;
}

test("install downloads the pinned release and leaves only the program", (t) => {
  const root = installFixture(t);
  install(["leapter-lab"], root);
  assert.equal(readFileSync(join(root, "tag"), "utf8").trim(), `v${VERSION}`);
  assert.deepEqual(readdirSync(join(root, ".leapter-tools/bin")), ["leapter-lab"]);
});

test("install keeps nothing from a changed download, another version or without a key", (t) => {
  const tampered = installFixture(t, { tamper: true });
  assert.throws(() => install(["leapter-lab"], tampered), /checksum/);
  assert.deepEqual(readdirSync(join(tampered, ".leapter-tools/bin")), []);

  const otherVersion = installFixture(t, { version: "9.9.9" });
  assert.throws(() => install(["leapter-lab"], otherVersion), /expected 1\.2\.3/);
  assert.deepEqual(readdirSync(join(otherVersion, ".leapter-tools/bin")), []);

  process.env.LEAPTER_CLI_PUBLIC_KEY = join(otherVersion, "absent.pub");
  assert.throws(() => install(["leapter-lab"], otherVersion), /No public key/);
});

/** A root with the project and a stand-in leapter-lab. */
function pushFixture(t, options) {
  const root = tempDir(t);
  mkdirSync(join(root, "leapter"));
  mkdirSync(join(root, ".leapter-tools/bin"), { recursive: true });
  writeFileSync(join(root, ".leapter-tools/cli-release.json"), JSON.stringify({ version: VERSION, commit: COMMIT }));
  const log = join(root, "log");
  writeFileSync(toolPath("leapter-lab", root), program(log, options), { mode: 0o755 });
  const env = { PATH: process.env.PATH };
  return { root, env, sent: () => (existsSync(log) ? readFileSync(log, "utf8").trim().split("\n") : []) };
}

const TARGET = ["--lab", "https://lab.test", "--space", "team"];

test("push sends the project to the named target and returns the exit code", (t) => {
  const f = pushFixture(t);
  assert.equal(pushProject(TARGET, f), 0);
  f.env.LEAPTER_LAB_URL = "https://env.test";
  f.env.LEAPTER_SPACE = "env-team";
  assert.equal(pushProject([], f), 0);
  assert.deepEqual(f.sent(), [
    "leapter push --lab https://lab.test --space team",
    "leapter push --lab https://env.test --space env-team",
  ]);

  assert.equal(pushProject(TARGET, pushFixture(t, { exitIn: "leapter" })), 3);
});

test("push sends nothing without a target or the pinned tool", (t) => {
  const f = pushFixture(t);
  assert.equal(pushProject([], f), 2);
  assert.equal(pushProject(["--lab", "https://lab.test"], f), 2);
  assert.equal(pushProject(["--space", "team"], f), 2);
  assert.equal(pushProject([...TARGET, "--force"], f), 2);
  assert.equal(pushProject([...TARGET, "other"], f), 2);

  const old = pushFixture(t, { version: "1.2.2" });
  assert.equal(pushProject(TARGET, old), 1);
  rmSync(toolPath("leapter-lab", f.root));
  assert.equal(pushProject(TARGET, f), 1);

  assert.deepEqual(f.sent(), []);
  assert.deepEqual(old.sent(), []);
});

test("an absolute path through a symlink still runs the script", (t) => {
  const link = join(tempDir(t), "scripts");
  symlinkSync(import.meta.dirname, link, "dir");
  for (const script of ["install-cli.mjs", "push-project.mjs"]) {
    const result = spawnSync(process.execPath, [join(link, script), "--unknown"], { encoding: "utf8" });
    assert.equal(result.status, 2, script);
    assert.match(result.stderr, /usage:/i);
  }
});
