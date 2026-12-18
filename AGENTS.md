# Leapter Starter Agent Instructions

This repository is a starter for building apps whose business logic lives in Leapter, not in application code.

The app shell is Next.js. The business logic is Veritas.

## Core Rule

Do not implement business rules, pricing formulas, scoring decisions, eligibility checks, policy gates, or calculations in React, TypeScript, server actions, or utility functions.

Those belong in Veritas files under:

```text
leapter/logic/<slug>/<slug>.logic.vts
```

Application code should collect inputs, call the Leapter runtime, and render results.

## Architecture

| Layer | Location | Responsibility |
|---|---|---|
| Requirements | `requirements/` | Source material for the app and business rules |
| Business logic | `leapter/` | Veritas `.logic.vts` files |
| UI | `web/src/modules/` | Forms, pages, charts, result display |
| Runtime selection | `web/src/lib/runtime.ts` | Run locally in the browser or call a remote Server Action |
| Browser runtime | `packages/runtime-browser/` | Execute converted blueprints locally |
| Remote runtime | `web/src/app/actions/`, `packages/leapter-client/` | Call the configured HTTP endpoint |

## Veritas Workflow

When creating or changing business logic:

1. Read the relevant requirements.
2. Create or edit the `.logic.vts` file.
3. Keep sections and descriptions readable by a domain expert.
4. Validate:

```bash
pnpm validate
```

5. Test execution from the `leapter/` directory:

```bash
cd leapter
../.leapter-tools/cli/leapter runtime run --model <slug> --input '{}' --format json
```

## App Workflow

Start the dev environment from the repo root:

```bash
pnpm dev
```

This starts two processes side-by-side:

- a watcher (`pnpm convert:blueprints --watch`) that compiles `.vts`
  blueprints to one project file on every change
- Next.js app on `localhost:4000`

The web app executes blueprints in-browser via `@leapter/runtime-browser` -
no runtime server is involved. Do not run `next dev` directly when testing
the full flow; the converter watcher needs to be running so the JSON stays
in sync with your `.vts` edits.

## Preserve Glass Mode

Glass Mode is the in-browser logic inspector. It is core to the starter.

When rewriting the UI, preserve:

- `GlassMode`
- `GlassMode.Toggle`
- `GlassMode.Result`
- the latest run data: `runId`, `modelId`, `traceData`, `inputData`, `outputData`

The point of the starter is that users can inspect the logic that produced a result.

## UI Guidance

Build a tailored UI for the use case. Do not use a generic form renderer unless the user explicitly asks for one.

Use the language and domain terms from the requirements. If the requirements are in German, the UI should be in German.

Prefer clear domain-specific controls:

- option cards for small enums
- toggles for yes/no choices
- sliders for meaningful numeric ranges
- charts or breakdowns for multi-part outputs
- inline validation for input problems

## Runtime And SaaS

Local validation and execution do not require a Leapter SaaS login.

Keep the demo local until its project has been converted to Veritas 0.11.
A later Lab push requires private release access and a named destination.
See the README for handling an existing project without overwriting local edits.

```bash
pnpm install-cli   # once: downloads and checks leapter-lab
.leapter-tools/bin/leapter-lab login --lab https://lab.leapter.com
pnpm push --lab https://lab.leapter.com --space <workspace>
```

`leapter-lab` is the CLI for the Lab. Every other Leapter command in this repo
stays on `.leapter-tools/cli/leapter`. The conditions for a push are in
README.md, "Push Blueprints to Leapter Lab".

Do not push or deploy unless the user explicitly asks.
