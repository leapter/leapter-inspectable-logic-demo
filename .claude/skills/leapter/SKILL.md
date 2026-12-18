---
name: leapter
description: Leapter CLI — manage projects, push blueprints, test via runtime API, and deploy to the SaaS platform. Covers the full development and deployment lifecycle.
version: '1.0.0'
globs:
  - 'leapter.project'
  - 'veritas.json'
  - '.leapter/**'
triggers:
  - leapter
  - leapter push
  - leapter validate
  - leapter login
  - leapter clone
  - leapter pull
  - leapter runtime
  - push blueprint
  - deploy blueprint
  - test blueprint
  - runtime api
  - leapter project
  - leapter list
  - leapter test
  - leapter test run
  - leapter test create
  - test suite
  - test case
  - regression test blueprint
priority: high
categories:
  - cli
  - deployment
  - api
---

# Leapter CLI — Project & Runtime Orchestrator

Manages the full lifecycle of a Leapter project: authoring and validating blueprints
locally, pushing to the SaaS platform, cloning remote projects, and executing
blueprints — in process, on a local server, or on a cluster that serves a
deployed release.

## Project Layout

A Leapter project has a fixed directory structure with two files at its root, `leapter.project` and `veritas.json`.
The CLI discovers the project by walking up from the current directory until it finds `leapter.project`.

```
my-project/
  leapter.project                                    # Project id and application identifier (JSON, required)
  veritas.json                                       # Language version, name, description (JSON, required)
  .gitignore                                         # Should include .leapter/
  logic/
    calculate-discount/
      calculate-discount.logic.vts                   # One blueprint per file
      tests/
        calculate-discount.test.json                 # Start with one file named after the blueprint
        happy-path.test.json                         # Split into scenario files once cases exceed ~25
        edge-cases.test.json
    validate-order/
      validate-order.logic.vts                       # Each blueprint in its own subdirectory
  data/
    types.data.vts                                   # Shared type definitions (optional)
  .leapter/
    .remote-config                                   # Remote binding (created by push/clone, gitignored)
```

### Rules

- **One blueprint per `.logic.vts` file** — each file contains exactly one `function` declaration
- **Each blueprint in its own subdirectory** under `logic/` — directory name matches filename: `logic/<slug>/<slug>.logic.vts`
- **Slugs are hyphenated lowercase** — e.g. `calculate-discount`, not `calculateDiscount` or `calculate_discount`
- **Type definitions** go in `data/types.data.vts` (optional, for shared custom types)
- **Test suites** live under `logic/<slug>/tests/<suite-name>.test.json` — one JSON file per suite, slug derived from the suite label. Round-trip through `push`, `clone`, `leap export`, and `leap import`.
- **The `.leapter/` directory** is gitignored — it stores local connection metadata

### Project Files (`leapter.project` and `veritas.json`)

A project needs both files at its root. Commit both.

`leapter.project` — the identity of the project:

```json
{
  "leapFormat": 2,
  "project": {
    "id": "<uuid>",
    "identifier": "project-name"
  }
}
```

`veritas.json` — the language version, the name and the description:

```json
{
  "languageVersion": "0.13",
  "label": "Project Name",
  "description": "Project description"
}
```

- `leapFormat` must be the number `2`
- `project.id` is the **canonical project ID** — used locally and on the server. `leapter init project` generates it; `leapter push` creates the remote project with this same ID
- When creating a new project from scratch (not cloned), `leapter init project` generates the UUID automatically
- `project.identifier` is the **application identifier**: the technical name of the project, and the name of the application in a Runtime Cluster. It is optional in the file, but a release needs it. The rule: lowercase letters, digits and dashes, starting and ending with a letter or a digit, at most 63 characters. `leapter validate` fails with `APPLICATION_IDENTIFIER_INVALID` when the value does not fit the rule. Do not change a stated value without asking the user: another value is another application in the cluster
- `languageVersion` is the version of Veritas. The CLI reads `0.13` and refuses every other version. Do not change the number to get past the refusal: the blueprints are still in the other version
- `typeModelId` in `leapter.project` is written by the Lab for a project with types. Keep it
- Neither file states a version of the project. The release name comes from `leapter release --name` only
- Neither file names the public blueprints — they are declared in the `.logic.vts` files (see below)

### Public and Private Blueprints

`public` directly before `function` makes a blueprint callable through the API. Without
it a blueprint is private: runnable in the app, callable by other blueprints, not an
endpoint. A project needs at least one public blueprint; several are allowed. A public
blueprint also appears as a public chapter in the SaaS UI.

`public` is valid only directly before `function` on a top-level declaration; anywhere
else it is a parse error. `leapter validate` fails with `NO_PUBLIC_BLUEPRINT` when no
blueprint declares it.

When creating a new project:

1. Decide which blueprints the caller invokes directly (the ones the frontend will call)
2. Declare each of them `public function` in its `logic/<slug>/<slug>.logic.vts` file
3. Every other blueprint is private — it can be called from a public blueprint or
   from another private one

### Blueprint ID Matching

Each `.logic.vts` file's function `//#id UUID` is the blueprint's model ID in the SaaS platform.
On `leapter push`, blueprints are matched to remote models by this ID:

- Matching ID → **updated**
- No match → **created** as new
- Remote-only → **unchanged** (not deleted)

**Run `leapter format` before relying on that ID.** A freshly authored `.logic.vts` carries no
`//#id`; `format` assigns it (and the `@V-…` marker of every step) in place. Until then every `leapter
convert` mints a **new** model id for the same blueprint, so anything that records ids —
an extraction map, a generated report — is pinned to ids that the next convert invalidates.
(`leapter push` runs `format` in place automatically before uploading, so a pushed project
always carries persisted ids.)

`format` prints `data/*.data.vts` with the identifiers it carries and adds none: the compiler
needs none there. A types document from the Lab (`leapter clone`, `leapter pull`) can carry
them. Keep those markers when you rename a type. The push then updates the type instead of
deleting it and adding a new one.

## Quick Reference

```bash
# Local development (no auth required)
leapter validate                                # Validate all .vts files in project
leapter validate <file.vts>                     # Validate a single file
leapter validate <dir>                          # Validate all .vts files in directory
leapter format                                  # Format .vts files AND assign the stable node/blueprint ids
leapter convert                                 # Convert blueprints to LogicFlowModel JSON for in-browser execution
leapter convert --watch                         # Reconvert on every .vts change (pair with `next dev`)
leapter convert --out web/src/leapter-blueprints  # Custom output dir
leapter runtime run --model <slug> --input '{}' # Execute blueprint locally
leapter runtime run --model <slug> --file in.json  # Execute with input from file
leapter runtime run --model <slug> --input '{}' --trace  # Stream trace/log events to stderr
leapter runtime describe --model <slug>          # Show blueprint input/output schema
leapter runtime trace list                      # List saved execution traces
leapter runtime trace show <id>                 # Inspect a trace
leapter runtime serve                           # Start local runtime server (port 4004)
leapter runtime serve --port 8080               # Start on custom port
leapter runtime serve --path ./my-project       # Serve from a specific directory
leapter spec validate <file.md>                 # Validate a spec document
leapter init project "Title" "Description"      # Create a new Leapter project
leapter init claude                             # Scaffold Claude Code environment

# Test suites (filesystem-only, no auth)
leapter test list                               # List every suite in the project
leapter test list <slug>                        # List suites for a single blueprint
leapter test show <slug>                        # Show the suite (or pick one via --suite)
leapter test show <slug> --suite <name> --format json
leapter test create <slug> --label "Happy path" # Scaffold an empty suite
leapter test create <slug> --label "Seeded" --from-run <runId>  # Seed first case from a saved run
leapter test add-case <slug> --suite <name> --input '{"x":1}' --expect '{"y":2}'
leapter test add-case <slug> --suite <name> --input @input.json --expect @expected.json
leapter test add-case <slug> --suite <name> --from-run <runId>     # Seed input + expected from a saved run
leapter test add-case <slug> --suite <name> --input '{"x":-1}' --expects-error
leapter test remove <slug> --suite <name>       # Delete the whole suite
leapter test remove <slug> --suite <name> --case <id>  # Delete a single case
leapter test run                                # Run every suite in the project
leapter test run <slug>                         # Run all suites for one blueprint
leapter test run <slug> --suite <name>          # Run a single suite
leapter test run <slug> --suite <name> --case <id> --format json

# The Lab (requires auth)
leapter login                                   # Authenticate via browser OAuth
leapter login <lab-url>                         # Login to specific instance
leapter login --api-key <key>                   # Authenticate with API key (local dev / CI)
leapter login <lab-url> --api-key <key>         # API key against specific instance
leapter logout                                  # Sign out and clear stored credentials
leapter push                                    # Push blueprints (auto-creates project on first push)
leapter push <directory>                        # Push from specific directory
leapter push --space <slug|id>                  # Push into a specific workspace (first push)
leapter clone                                   # List remote projects available for cloning
leapter clone <project-id>                      # Clone a remote project locally
leapter clone <project-id> -o <dir>             # Clone to specific directory
leapter pull                                    # Bring the Lab state into the linked working copy
leapter pull <directory>                        # Pull into a specific directory
leapter pull --force                            # Overwrite local changes that Lab does not have
leapter list                                    # List blueprints in current project
leapter projects list                           # List all your accessible projects (with workspace)
leapter projects create <name>                  # Create a new project on the server

# Deploy to a cluster — release AND deploy, both steps
leapter release --name 1.0.0                    # Write and push the release/1.0.0 git tag (no Lab call)
leapter release --name 1.0.0 --json             # Machine-readable result
leapter deploy --env <slug> --project . --tag 1.0.0 --reason "..."   # Admit the release and serve it
leapter deploy --env <slug> --tag 1.0.0 --reason "..."               # Serve a release that is already admitted
leapter rollback --env <slug> --tag 1.0.0 --reason "..."             # Go back to that release

# A release deployed to a cluster
# `endpoint` asks the control plane: LEAPTER_CLUSTER_TOKEN or `leapter cluster login`
leapter cluster endpoint --cluster <url> --env <slug> --app <slug>   # Where it answers
# `run` and `describe` call the engine: LEAPTER_EVALUATION_KEY
leapter cluster run --cluster <url> --env <slug> --app <slug> --blueprint <slug> --input '{}'
leapter cluster describe --cluster <url> --env <slug> --app <slug>   # Its OpenAPI document

# Retired, and they only say where to go now: `leapter runtime run remote`,
# `leapter runtime endpoint`, `leapter runtime describe --remote` and
# `leapter runtime api-key`. They all addressed the old fused runtime.

# Build identity (put this in any bug report)
leapter version                                 # Version, commit, commit date, Node, platform
leapter version --json

# Keep the bundled guidance in step with the CLI
leapter init claude --check                     # Does this project's skill copy match the CLI? (exit 1 if not)
leapter init claude                             # Refresh it

# Is the CLI itself current?
leapter update                                  # Compare against the published build, print the install command
leapter update --check                          # Exit 1 if a newer build is published
leapter update --json

# Debugging
leapter push --verbose                              # Verbose output (URLs, auth, response details)
LEAPTER_DEBUG=1 leapter push                        # Same via env var
```

## Workflow

The CLI is designed for **offline-first development**. You can author, validate,
and execute blueprints entirely locally — no SaaS connection needed until you're
ready to deploy.

**These skill files are a snapshot, not a live feed.** `leapter init claude`
copies them into the project, and they stay at that version until it is run
again — while `veritas-spec.md` keeps being revised under the same
filename. `leapter validate` prints a note when the project's copy differs
from the CLI's; `leapter init claude` refreshes it. If guidance here conflicts
with what `leapter validate` accepts, the validator is right and this copy is
stale.

**Deploying is two commands, not one.** `leapter release` writes the release
as a git tag on this checkout; `leapter deploy --tag` serves it on a cluster.
A cluster runs *releases only*, and `leapter push` deploys nothing — a blueprint
that was pushed but never released and deployed keeps running the previous
release. This fails silently in the worst way: a corrected rate that was pushed
and not deployed goes on computing with the old value, and nothing reports an
error.

`leapter release` reads `project.identifier` from the committed `leapter.project`
and writes it into the release data. A project without it, or with a value that
does not fit the rule, is refused with exit code 2, and nothing is released.
The message shows the line to add. Commit the change before you release.

```bash
leapter validate && leapter release --name 1.0.0 && \
  leapter deploy --env <slug> --project . --tag 1.0.0 --reason "Rate fix"

# Verify what is live. A release deployed to a cluster answers runs there:
leapter cluster run --cluster <url> --env <slug> --app <slug> \
  --blueprint <slug> --input '{}'
```

**Important:** If the user asks to create a blueprint or project and there is no
`leapter.project` file in the working directory, run `leapter init project` first
(with `--no-starter` if you'll generate the blueprint yourself).

### Step 1. Create or open a project

**If no `leapter.project` file exists**, create one:

```bash
leapter init project "My Calculator" "Calculates things"
cd my-calculator
```

This creates `leapter.project`, `veritas.json`, `logic/`, `data/`, `.gitignore`, and
a starter blueprint. Use `--no-starter` when you'll write the blueprint yourself or
generate it from a spec:

```bash
leapter init project "Tax Engine" "Vehicle tax calculation" --no-starter
```

Use `--dir <path>` to control the target directory (defaults to a slugified title).

The command also writes `project.identifier`, the name of the application on a
Runtime Cluster: a proposal from the title and the project id, or the value of
`--identifier <identifier>` (for example `--identifier credit-check`).

For an existing project, just `cd` into the directory containing `leapter.project`.

### Step 2. Author blueprints locally

Write `.logic.vts` files using the `leapter-veritas` skill. That skill handles
Veritas syntax, generation constraints, and the validate-fix loop.

Follow the project layout described above: one blueprint per `.logic.vts` file,
each in its own subdirectory under `logic/`.

### Step 3. Validate locally

**Always validate before anything else.** Invalid `.vts` files will cause
problems downstream (empty blueprints on push, runtime errors).

`leapter validate` sends the project to the Veritas checker and, when the checker
refuses nothing, to the compiler. It reports both: a checker finding and a compiler
refusal are each an error at its file and line. A file that passes here passes in the
Lab. A new blueprint carries no identifiers, and the compiler needs one on every
element, so run `leapter format` first: it adds them.

```bash
leapter format                            # Add the identifiers a new blueprint is missing
leapter validate                          # Whole project — must show "all valid"
leapter validate my-blueprint.logic.vts   # Single file
leapter validate logic/                   # All files in a directory
```

### Step 4. Execute locally

Run blueprints directly on your machine using the embedded runtime —
no server, no auth, no network required:

```bash
leapter runtime run --model <slug> --input '{"amount": 100, "rate": 0.19}'
leapter runtime run --model <slug> --file test-input.json
echo '{"x": 42}' | leapter runtime run --model <slug>
```

The `--model` flag accepts a **slug**, the blueprint UUID, or a path to a
`.logic.vts` file. The slug is the canonical underscore form the CLI prints
(`claim_assessment`); the directory name under `logic/` (`claim-assessment`)
works as an alias. Results are printed as structured JSON.

Use `--node <node-id>` to execute a specific subtree for focused testing.

### Step 5. Inspect traces

Every local run saves a trace to `.leapter/runs/` for debugging:

```bash
leapter runtime trace list                # List recent traces
leapter runtime trace show <trace-id>     # Inspect execution details
```

Control trace retention with `--keep-traces N` on `runtime run`.

### Step 6. Author and run test suites

Once a blueprint behaves the way you want for a given input, pin that
behaviour as a regression test. Suites are plain JSON under
`logic/<slug>/tests/` and run in-process against the local runtime — no
server, no auth, no network.

**File naming.** Start with a single `<blueprint-slug>.test.json`. Split
only when cases exceed ~25 — at that point name each file after the
scenario group it covers, `kebab-case`, e.g. `happy-path.test.json`,
`edge-cases.test.json`, `validation.test.json`, `tier-thresholds.test.json`.
Describe the scenario, not the implementation (`happy-path`, not `batch-1`).

**Scaffold from scratch:**

```bash
leapter test create <slug> --label "Happy path"
leapter test add-case <slug> --suite happy-path \
  --input '{"amount": 100, "rate": 0.19}' \
  --expect '{"total": 119}'
```

**Or seed cases from saved runs** (fastest when the output is already
correct — no need to retype inputs or transcribe outputs):

```bash
# Capture the runId straight from `runtime run --format json` — the run is
# saved to .leapter/runs/ automatically.
RUN_ID=$(leapter runtime run --model <slug> --format json \
  --input '{"amount": 100, "rate": 0.19}' | jq -r .runId)

leapter test create <slug> --label "Happy path" --from-run "$RUN_ID"

# Add more cases the same way:
RUN_ID=$(leapter runtime run --model <slug> --format json \
  --input '{"amount": 0, "rate": 0.19}' | jq -r .runId)
leapter test add-case <slug> --suite happy-path --from-run "$RUN_ID" \
  --label "Zero amount"
```

`runtime run` is quiet by default — trace/log events only appear if you
pass `--trace`.

**Agent tip:** `test add-case` prints the new case id on stdout and the
confirmation on stderr, so you can capture it in a variable:

```bash
CASE_ID=$(leapter test add-case <slug> --suite happy-path \
  --input '{"x": 1}' --expect '{"y": 2}')
```

**Large payloads:** pass `--input @input.json` / `--expect @expected.json`
to read JSON from a file instead of quoting it inline.

**Error expectations:** use `--expects-error` for cases that should fail.
Pair with `--expect '{"detail": "..."}'` to assert on the error message.

**Run:**

```bash
leapter test run                               # Every suite in the project
leapter test run <slug>                        # One blueprint's suites
leapter test run <slug> --suite <name>         # Single suite
leapter test run <slug> --suite <name> --case <id>  # Single case
leapter test run --format json                 # Machine-readable output for CI
```

Exit code is `0` when every case passes, `1` when any case fails or
errors. Suites round-trip through `push`, `clone`, and the `leap
export`/`leap import` commands — so checking them into git keeps your
server in sync.

### Step 7. Iterate

Repeat steps 2–5 until the logic is correct:

```
Author → Validate → Run → Inspect → Fix → Repeat
```

Run `leapter test run` after each blueprint change so regressions show
up immediately, not after the next push. This loop is entirely offline
and fast — no deploy/push cycle needed.

### Step 8. Serve locally (optional — for frontend development)

Start a local HTTP server that mirrors the production runtime API:

```bash
leapter runtime serve                     # Starts on http://localhost:4004
leapter runtime serve --port 8080         # Custom port
leapter runtime serve --path ./my-project # Serve from a specific directory
```

The server exposes:

- `POST /api/v1/{appspace}/{appId}/models/{slug}/runs` — execute a blueprint
- `GET /api/v1/{appspace}/{appId}/openapi` — OpenAPI 3.0 spec
- `GET /health` — health check

The `{appspace}` and `{appId}` path segments accept any value (not enforced locally).
No authentication is required. Blueprints are re-read from disk on every request
(hot reload — edit a `.vts` file and the next request picks up the change).

## Interpreting "push the project"

When the user says "push the project" (or "deploy", "publish"), assume they mean
**push blueprints to the Leapter SaaS** via `leapter push`. Deploying the web
app (e.g. to Vercel) is out of scope for this CLI.

Before running `leapter push`:

1. **Check login.** `leapter push` requires an authenticated session. If the
   user is not logged in, run `leapter login` first.
2. **Announce the target endpoint.** Report the host (e.g.
   `https://lab.leapter.com`) before pushing so the user can confirm. The
   host comes from the login session / `.leapter/.remote-config`.
3. **Push itself does not need an API key** — it uses the OAuth session from
   `leapter login`.
4. **Workspace targeting.** Projects live in workspaces. With one workspace the
   push lands there automatically; with several, pass `--space <slug|id>` (or
   set `LEAPTER_SPACE`) — without it the push fails listing the available
   workspaces (in a terminal it prompts instead). The chosen workspace is
   recorded in `.leapter/.remote-config` and reused on later pushes.
5. **Calling a deployed release needs its own key.** A release that runs on a
   cluster is called with an evaluation key, read from
   `LEAPTER_EVALUATION_KEY`. The key is minted in that cluster's Admin UI,
   for one environment and one application — the CLI cannot mint one.

### Step 9. Push & build a website (when ready)

When you want a **production website** backed by Leapter blueprints, the
website calls a release that a cluster serves. Push and release first, then
read the addresses off the cluster. This is the only step that requires
authentication.

#### 9a. Authenticate and push

```bash
leapter login                                   # Opens browser for OAuth
leapter push                                    # Upload blueprints (auto-creates project on first push)
```

**Do NOT push until `leapter validate` reports all files as valid.** Invalid
`.vts` files create empty/broken blueprints on the platform.

After pushing, check the output — if a blueprint shows "created" but has no
content in the SaaS UI, the `.vts` file had parse errors.

#### 9b. Get the key that calls the release

Your website needs a key to call the blueprints of a deployed release. That
key is an **evaluation key**, and it is minted in the cluster's Admin UI, for
one environment and one application. The CLI cannot mint one
(`leapter runtime api-key` is retired: it stored a single key per project,
and one key cannot stand for many environment-and-application pairs).

Put it where the caller needs it:

```
LEAPTER_EVALUATION_KEY=...      # for leapter cluster run / cluster describe
```

A Lab API key (`LEAPTER_API_KEY`) is a different thing. It authenticates
`leapter push`, `leapter pull` and the other Lab commands, and it does not
call runs.

#### 9c. Get the run address and the schema

```bash
leapter cluster endpoint --cluster <url> --env <slug> --app <slug>
leapter cluster describe --cluster <url> --env <slug> --app <slug>
```

`endpoint` prints the address each callable blueprint answers on, with a curl
snippet. `describe` prints the OpenAPI document of the release that is
serving, so you get the input and output schema your frontend is written
against.

They take different credentials, because they ask different services.
`endpoint` asks the control plane, so it takes the cluster credential —
`LEAPTER_CLUSTER_TOKEN`, or the `leapter cluster login` entry for that
cluster. `describe` calls the engine, so it reads
`LEAPTER_EVALUATION_KEY`, like `leapter cluster run`.

#### 9d. Build the website

Call the run address from your frontend. Keep the key on the server side: it
may run the blueprints of that application.

```typescript
const response = await fetch(runUrl, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': process.env.LEAPTER_EVALUATION_KEY!,
  },
  body: JSON.stringify(formData), // fields at top level, not nested
});
const { outputData } = await response.json();
```

**Request format:** Fields go at the top level (not nested under `input`).
**Response format:** Output data is in `outputData` (not `output` or `data`).

### Step 10. Clone (download a remote project)

To download a remote project into a new directory as local `.vts` files:

```bash
leapter clone                                   # List available projects
leapter clone <project-id>                      # Clone a specific project
leapter clone <project-id> -o my-project        # Clone to a specific directory
```

This exports the project as a ZIP, extracts it, and writes connection metadata
to `.leapter/.remote-config`. The cloned `leapter.project` retains the
server's project ID, so subsequent `leapter push` commands work immediately.

**Note:** Clone cannot be run inside an existing Leapter project directory.

### Step 11. Pull (bring Lab changes into the working copy)

When someone changes blueprints, tests or types in Lab, bring that state into
the working copy that `push` or `clone` linked to the project, then test it
locally:

```bash
leapter pull                                    # Stream head of the linked project
leapter validate && leapter test run            # Check what came from Lab
```

The loop is: **change in Lab → `leapter pull` → `leapter test run`**.

`pull` makes the project files — `leapter.project`, `veritas.json`, everything under `logic/`
(blueprints and `tests/`) and under `data/` — equal to Lab. A file Lab has
replaces the local one; a file Lab no longer has is deleted. `.leapter/` and
all other files stay untouched. The pulled sources carry the node markers Lab
assigned (`//#id`, `@X-…`), so local traces keep stable node IDs. The report
has the format of `push`: `+ <path> (new)`, `~ <path> (changed)`,
`- <path> (removed)`, then the counts, or `Already up to date.`

`pull` does not merge. `push`, `pull` and `clone` record the project files as
Lab has them in `.leapter/.sync` (sha256 per file). When a local file has changed
since then, or is new, `pull` writes nothing and exits `2` with the list of
files. Decide: `leapter push` sends the local changes to Lab,
`leapter pull --force` replaces them with the Lab state. Without
`.leapter/.sync` (a working copy from before `pull`), every local file that
differs from Lab counts as a local change: run `leapter push` once, or
`leapter pull --force`.

Exit codes: `0` pulled or up to date, `1` no linked project (run `leapter push`
first) or the download failed, `2` local changes (or no `leapter.project`),
`3` not authenticated.

## REST API Reference

Base URL pattern: `https://{run-host}/runtime/api/v1/{env}/{app}`

| Method | Path                                  | Purpose                                            |
| ------ | ------------------------------------- | -------------------------------------------------- |
| `POST` | `/{env}/{app}/models/{slug}/runs`     | Execute a blueprint                                |
| `GET`  | `/{env}/{app}/openapi`                | OpenAPI 3.0 spec (lists the callable blueprints)   |

Example (a release deployed to a cluster):

```
GET  https://{run-host}/runtime/api/v1/prod/billing/openapi
POST https://{run-host}/runtime/api/v1/prod/billing/models/{slug}/runs
```

Example (local serve):

```
GET  http://localhost:4004/api/v1/local/local/openapi
POST http://localhost:4004/api/v1/local/local/models/{slug}/runs
```

`env` is the environment slug and `app` the application name, which is the
identifier of the project. The run host is the cluster's own, which you do not
have to guess:
`leapter cluster endpoint --cluster <url> --env <slug> --app <slug>` prints
every finished address. The key goes in `X-API-Key`.

### CLI API: project timeline

`GET https://{host}/api/v1/cli/project/timeline?appId={projectId}[&space={id|slug}][&stream={slug}][&since={release}][&page={n}]`

Returns the releases of a project and one page of its changes, both newest
first. Use it from a server-side app that holds an API key, for example to
show which release is in production and what changed since.

- `appId` — the project `id` from `leapter.project`.
- `space` — the workspace (id or slug). Only necessary when the project id
  exists in more than one of your workspaces (409 lists them). An API key is
  bound to one workspace already.
- `page` — 0-based page of changes, 50 per page. Default `0`.
- `stream` — only the changes of this stream (`main`, a draft or a review).
  An unknown slug gets 404 `Stream Not Found`.
- `since` — only the changes after this release (for example `v1.0.0`): on
  the stream the release was cut from, above the version it froze. An unknown
  release gets 404 `Release Not Found`. With `stream` too, the stream must be
  the one of the release, else 400. If the change the release was cut from is
  no longer at that version (for example, it was deleted and a later change
  took its version), or the release records no change, the answer is 409
  `Release Anchor Moved` instead of a wrong list.
- Auth: `X-API-Key` (the key needs **read** on the project — an execute-only
  key gets 403), `Authorization: Bearer`, or a Lab session.

```bash
curl -H "X-API-Key: $LEAPTER_API_KEY" \
  "https://lab.leapter.com/api/v1/cli/project/timeline?appId=<project-id>"

# What changed since production v1.0.0?
curl -H "X-API-Key: $LEAPTER_API_KEY" \
  "https://lab.leapter.com/api/v1/cli/project/timeline?appId=<project-id>&since=v1.0.0"
```

```json
{
  "project": { "id": "…", "label": "…", "workspace": { "id": "…", "slug": "…" } },
  "releases": [
    { "id": "…", "versionName": "v1.0.0", "description": "…",
      "contentDigest": "sha256:…", "releaseDigest": "sha256:…",
      "sourceAppVersion": 6, "sourceStreamId": "…", "sourceChangeId": "…",
      "createdAt": "…", "createdBy": "…" }
  ],
  "changes": {
    "items": [
      { "id": "…", "appVersion": 6, "operation": "save", "source": "lab",
        "title": "…", "description": "…", "streamName": "Main", "streamType": "main",
        "affectedCount": 2, "authorName": "…", "gitCommitSha": null, "createdAt": "…" }
    ],
    "page": 0, "pageSize": 50, "totalCount": 6, "hasNextPage": false
  }
}
```

`sourceChangeId` is the `id` of the change the release was cut from, or
`null` when the release records none. Use it to find the release in
`changes.items`.

A release has two digests (ENG-4278). `contentDigest` is over the canonical
project json and answers "is this the same logic?" — `leapter release digest`
recomputes it from a checkout. `releaseDigest` is over that digest and the
release name, and answers "is this the same release?", so the same logic
released under another name is a second release. It is `null` on a release cut
before the split. `workspace.slug` is `null` when the project is not in one of
your workspaces.

### CLI API: project streams

`GET https://{host}/api/v1/cli/project/streams?appId={projectId}[&space={id|slug}]`

Returns the open streams of a project with their head versions: the main stream
first, then the drafts, newest updated first. Use it to let a person pick a
draft, and to pin one version before a batch of runs —
`stream:<slug>@<headAppVersion>`, read once, so a replay never mixes two
versions.

- `appId` — the project `id` from `leapter.project`.
- `space` — the workspace (id or slug). Only necessary when the project id
  exists in more than one of your workspaces (409 lists them). An API key is
  bound to one workspace already.
- Auth: `X-API-Key` (the key needs **read** on the project — an execute-only
  key gets 403), `Authorization: Bearer`, or a Lab session.
- Only streams somebody still works on. A draft under review is listed —
  `status` is `reviewing` — because edits on it land in the same draft. An
  abandoned, applied or archived draft is never listed, and neither are the
  agent's internal streams.

```bash
curl -H "X-API-Key: $LEAPTER_API_KEY" \
  "https://lab.leapter.com/api/v1/cli/project/streams?appId=<project-id>"
```

```json
{
  "streams": [
    { "slug": "main", "name": "Main", "type": "main", "status": "active",
      "headAppVersion": 6, "baseStreamSlug": null,
      "updatedAt": "2026-09-20T10:00:00.000Z" },
    { "slug": "hail-rules", "name": "Hail rules", "type": "draft",
      "status": "active", "headAppVersion": 9, "baseStreamSlug": "main",
      "updatedAt": "2026-09-24T10:00:00.000Z" }
  ]
}
```

`baseStreamSlug` is the stream this one branched from — `null` for main, which
has none, and for a base that no longer exists. Pass a `slug` as `stream` to
the timeline route to read the changes of that stream.

### CLI API: release artifact

`GET https://{host}/api/v1/cli/project/release-artifact?appId={projectId}[&space={id|slug}][&version={versionName}]`

Returns one release of a project and its artifact: the JSON that the runtime
executes for that release. Use it to show the rule text that decided a run of a
release — the artifact carries the node ids of the run, and each section with
its label and description.

- `appId` — the project `id` from `leapter.project`.
- `space` — the workspace (id or slug). Only necessary when the project id
  exists in more than one of your workspaces (409 lists them). An API key is
  bound to one workspace already.
- `version` — the release name, for example `v1.0.0`. Omit it for the newest
  release. An empty `version` is a 400.
- Auth: `X-API-Key` (the key needs **read** on the project — an execute-only
  key gets 403), `Authorization: Bearer`, or a Lab session.
- 404 `Release Not Found` — no release with that name, or no release at all.

```bash
curl -H "X-API-Key: $LEAPTER_API_KEY" \
  "https://lab.leapter.com/api/v1/cli/project/release-artifact?appId=<project-id>&version=v1.0.0"
```

```json
{
  "release": { "id": "…", "versionName": "v1.0.0", "description": "…",
    "contentDigest": "sha256:…", "releaseDigest": "sha256:…",
    "sourceAppVersion": 6, "sourceStreamId": "…", "sourceChangeId": "…",
    "createdAt": "…", "createdBy": "…" },
  "artifact": { "version": "3", "languageVersion": "0.13", "project": { … }, "models": [ … ], "typeModel": { … } }
}
```

`release` has the same fields as an entry of `releases` in the timeline;
`sourceChangeId` is `null` when the release records no change. `artifact` is
passed through unchanged. Do not expect a fixed schema beyond `version`
and `models`.

## Troubleshooting

### Push says "created" but blueprint is empty in SaaS UI

The SaaS parser rejected the file content but created the blueprint shell. Fix:

1. Re-validate locally with `leapter validate`
2. Delete the function's `//#id` line and run `leapter format`, which gives the function a new identifier, to force recreation, then push again

### Push returns 403 Forbidden

Common causes:

- **Duplicate node IDs** across `.vts` files in the project — IDs must be globally unique
- **Node IDs conflict** with blueprints in other projects in the same appspace
- **API key not workspace-scoped** — the key is bound to an account that is not
  one of your workspaces (e.g. a legacy personal-account key). Create a new API
  key in your workspace and log in with that.
- Fix: delete the conflicting identifiers (the `//#id` line, the `@V-…` markers) and run
  `leapter format`, which adds new ones, then push again

### Push asks for a workspace (409) or reports "No Workspace" (412)

- **409 Workspace Selection Required** — you belong to several workspaces and
  none was specified. Re-run with `--space <slug|id>` (or set `LEAPTER_SPACE`).
  The error lists the available workspaces.
- **412 No Workspace** — your user has no workspace yet. Sign in to the Leapter
  web app once (it provisions your workspace), then retry. The CLI never
  creates workspaces.

### Push says "unchanged" but content is stale

The push matches blueprints by their function `//#id UUID`. If the ID matches a remote blueprint, it's considered "unchanged" even if the content differs (when the content hash matches). Fix:

- Delete the function's `//#id` line and run `leapter format`, which gives the function a new identifier, to force re-creation

### Runtime returns empty `{}` output

Common causes:

- **The run faulted** — a fault stops the run before it writes the outputs. Run with
  `--format json` and read `runtimeErrors`: each one names the step (`nodeRef.nodeId`)
  and the fault (`title`, `detail`).
- **Blueprint content didn't upload** — check the SaaS UI to verify the blueprint has logic content

### Blueprint-call result used as a scalar: "the operation does not take these values"

A call to another blueprint binds the **full output record** to its result, not a single
value. The call names the callee by its declared function name, and the caller declares
the result in `locals { }` with no type:

```text
locals {
  //* Looked up rate
  looked
}
//* Look up the rate
looked = rate_lookup(amount: price);
```

`looked` is then `{ "rate": 5 }`, so `total = looked + price;` passes `leapter validate`
and faults at the run with `TypeMismatch`: "`looked + price`: the operation does not take
these values." Read the output by its field: `total = looked.rate + price;`. See _Calls_
in the `leapter-veritas` skill.

## Tool Routing

- **Business logic / Veritas code** → `leapter-veritas` skill
- **CLI operations / deployment / testing** → This skill
