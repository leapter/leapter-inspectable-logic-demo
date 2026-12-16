---
name: leapter-veritas
description: Write and modify valid Veritas blueprints — the DSL for Leapter business logic.
globs:
  - '**/*.vts'
  - '**/*.data.vts'
triggers:
  - veritas
  - blueprint
  - create blueprint
  - modify blueprint
  - business logic
  - decision rules
  - .vts
  - .data.vts
priority: high
categories:
  - dsl
  - blueprint
---

# Veritas Blueprint Authoring

Veritas is a business logic DSL built on **literate programming**. A blueprint is living documentation of business rules and algorithms, read by domain experts who are not programmers. Sections structure the narrative in domain language, and each section explains **why** the logic exists, not only what it does.

## Reference

Author against [veritas-spec.md](veritas-spec.md) (the language: statements, types, the rules of the checker) and [veritas-functions.md](veritas-functions.md) (the type words and every library function, each with a tested example). Each file states the language version it teaches. After a CLI update, `leapter init claude` refreshes this project's bundled skill files.

Every form they show passes check, compile and run in Leapter, and a form they do not show is refused. Write no other syntax, even when another language or an older Veritas has it.

## Shape the interface to fit the domain

The contract (`inputs { }` and `outputs { }`) is what a domain expert reads first. Let the domain decide its shape, not a habit:

- **Independent values are type words** (`string`, `number`, `bool`, `date`, `timestamp`, and lists of these). A handful of them needs no types document.
- **A thing with fields is a structure**: when a field is itself a record or a list of records (an order with its lines), when a name makes the contract clearer than a long list of inputs, or when values always travel together (a customer).
- **A value from a known set is a choice**: `tier: string choice ["bronze", "silver", "gold"]`. A set used twice gets a name in the types document. The run refuses any other value, so do not check it again by hand.
- **Data of an unknown shape is `any`**, and you test its kind (`type(raw) == number`) before every use.
- **A failure that a caller must tell apart is an error type.** When the brief names a distinct way to fail ("if income is missing, report which field"), define it with `define … as Error { … }` and `throw` it with its fields set. The run result names the type and carries the fields, so a test or an API client branches on the type, not on message text. Keep `throw "…"` for a one-off complaint.

## Creation Protocol

Creation follows **structure first, then logic**. A domain expert should be able to review and validate the narrative skeleton before any code is written.

```text
1. UNDERSTAND  Read requirements, identify inputs/outputs/business rules
2. STRUCTURE   Create the .logic.vts with the contract blocks + sections
               - Shape inputs/outputs to fit the domain (see above)
               - A blueprint description ("""...""") under the //* title
               - Section descriptions explaining the rationale
2.5. MODEL     If inputs/outputs use structures, named choices or error types:
               - Create or extend data/types.data.vts with them
                 (one types document per project — extend the existing file)
               - leapter format, then leapter validate → fix any errors
                 in the types file
               - Only then reference the types from the contract
3. IMPLEMENT   Write logic per veritas-spec.md
4. VALIDATE    leapter format, then leapter validate (format adds the
               identifiers that the compiler needs; never write one)
5. FIX         On errors, fix and re-validate (max 3 attempts)
6. REPORT      If still failing, report to user with error details
```

## Modification Protocol

```text
1. READ        Read the existing .vts file (and data/types.data.vts if present)
2. UNDERSTAND  Understand current logic + the requested change
3. EDIT        Modify using the Edit tool — or rewrite the file when the
               change is sweeping; either way keep the existing identifiers
4. VALIDATE    leapter format, then leapter validate (format adds the
               identifiers of the new steps)
5. FIX         On errors, fix and re-validate (max 3 attempts)
6. REPORT      If still failing, report to user
```

## Project Layout

A Leapter **project** is a set of blueprints that work together. Each blueprint file lives in its own subdirectory under `logic/`:

```text
logic/
  calculate-discount/
    calculate-discount.logic.vts
  validate-order/
    validate-order.logic.vts
data/
  types.data.vts              # shared types (only when needed)
leapter.project               # project identity: its id and identifier
veritas.json                  # language version, label and description
```

One function per file. Slugs are hyphenated lowercase. Required for `leapter runtime run --model <slug>` to find the file. The two files at the root belong together, so keep both. Visibility lives in the source, not in these files — see _Visibility_ under **Functions** in `veritas-spec.md`.

When the project needs structures, named choices or error types, they live in a single `data/types.data.vts` file. Do not split it into `data/customer.data.vts`, `data/order.data.vts`, etc.

## Decomposition

Structure a project like any well-written program: small, named, single-purpose functions that call each other. A public blueprint orchestrates, and each private helper does one thing: a lookup, a validator, the work on one item of a loop, one phase of a pipeline. A 500-line function is bad code here too.

**Each function lives in its own file**: a helper is a standalone blueprint at `logic/<slug>/<slug>.logic.vts`, not a nested function. Call it by its declared function name: see _Calls_ in `veritas-spec.md`.

**Create helpers before their callers.** A call resolves only to a blueprint that exists, or that you wrote or proposed earlier in this turn. So write the helper first, then the caller. When a call names a function that does not exist yet, that is not a syntax error: do not change the call form, create the helper.

## Critical Rules

veritas-spec.md explains each rule.

- **Every statement needs a `//* label`** — a 2–6 word business headline, mandatory, also on every parameter and every local. Add context the adjacent code can't (the WHY); never restate the expression, never reuse a label across nodes, no trailing period. Sections use their title as the label. See _Labels and descriptions_ in the spec for examples.
- **Declare every local with its type** in `locals { }`, loop items and macro names too (the element type, never `any`). A value that can be missing is `T | null`. A call result is the one local with no type.
- **Build a structure value with a construction**, with every field that has no default and no `?`. A call result never goes to a structure.
- **Write every output on every path**, give it a default, or make it optional with `?`.
- **No `var`, no contract as a signature, no standalone `if`, no `else if`**: every decision is a branch of a `choose`. `c ? a : b` picks one of two values; `x in xs` tests a member of a list.
- **`return;` takes no value**: write the outputs first.
- **Build a list with `map` or `filter`**: add an item with `xs = xs + [x];` only when it depends on the items before it, and join two lists with `all = a + b;`.
- **No annotation, no bounds, no value formats**: check a range or a length in the logic, and `throw`.
- **Never write an identifier.** When you change a blueprint, with an edit or a full rewrite, keep the markers on every node you keep.
- **Do not use a form that the product refuses** — `and`, `or`, `===`, `t?: T` on a local, a call inside `assign { }`, `math.round(x, 2)`, `now()`. The spec lists what to write instead.
- **A `choose` made only of `==` comparisons that give an output MUST be a `decide first` table.** See _Decision tables_ in the spec.
- **A brief that says "if X fails, do Y" asks for a `catch`.** Put the call that can fail in a section, and catch the error type of the helper by its name. See _Sections and catch clauses_ in the spec.
- **When you do define types, they live in `data/`, logic lives in `logic/`.** Never write a `define` in a `.logic.vts` file. **Types-first:** before adding or referencing a shared shape, read the existing types document and reuse a type rather than duplicating it.
- **One types document per project.** When the project needs structures, named choices or error types, use a single `data/types.data.vts`.
- **Describe every blueprint and every section.** Put a `"""description"""` under the function's `//* title` (1–3 sentences on the business purpose) and a clear `"""description"""` in every section (2–3 sentences, or 1–2 for simple setup, validation, or lookups): state the business rule and outcome plus the context the code cannot express (e.g. intent, constraints, sources, assumptions) — never a mechanical step-by-step replay and never invented citations. See _Sections and catch clauses_ in the spec.
