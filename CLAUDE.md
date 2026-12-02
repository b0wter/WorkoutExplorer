# Workout Explorer

A small, free viewer for FIT files: upload one, get a shareable page with linked map, charts and laps. For the operator and their friends; no accounts, no external services, store as little as possible.

Keep answers to the user concise unless the user asks for detail or an explanation. Present open decisions as a numbered list with a suggestion each; the user answers by number.

## Where things live

| Folder | Contents | Written by |
| --- | --- | --- |
| `spec/` | Product specification and technical design: the source of truth | user, senior-requirements-engineer |
| `features/` | One file per feature (`F-NN-*.md`) plus `README.md` index, coverage and decisions | senior-requirements-engineer (the Status and Waiting on columns of the index: main session) |
| `architect/` | Architecture documents and ADRs per feature, plus `INDEX.md` | senior-architect |
| `src/` | All code (Go server and Svelte front end); layout decided by the architect | senior-backend-engineer, senior-frontend-engineer |
| `qa/` | QA reports per feature and round, plus `INDEX.md` | senior-qa-engineer |
| `.claude/agents/` | Project agents | — |

## Delivery workflow

The main session orchestrates: it picks the lane, starts each agent with the right files, routes findings, reviews diffs, commits, and keeps the Status and Waiting on columns in `features/README.md` current. It does not write architecture, code or QA reports itself. Features go one at a time, in the build order of `features/README.md`.

### Pick a lane by risk

| Lane | Use for | Steps |
| --- | --- | --- |
| **Small** | Settings, limits, wording, comments, small bug fixes with an obvious fix, minor QA follow-ups | One engineer makes the change, adds a one-line note to the affected ADR or design doc if a recorded decision changes, and runs `make ci`. The main session reviews the diff and commits. No architect, no QA round. |
| **Normal** | A new feature | 1. `senior-architect` writes a short design (decisions and constraints, about one to two pages). 2. The engineer(s) build it. 3. One `senior-qa-engineer` pass against the acceptance criteria. |
| **Critical** | Privacy (UP-9, coordinates, tokens), data loss, security | The normal lane, plus whatever extra checking the risk needs (fuzzing, sweeps, mutants), and QA at effort high. |

When unsure, take the lower lane and move up if the work turns out riskier.

### Roles

1. **Architecture** - `senior-architect` (global agent) writes decisions and constraints to `architect/`: module boundaries, data formats, trade-offs, things a later reader might question. It does **not** write test names, helper signatures, value lists or step-by-step work orders; that is the engineer's job. Effort: high for a feature's first design, medium for revisions.
2. **Implementation** - the engineer named by the feature's **Owner** (`senior-backend-engineer`, `senior-frontend-engineer`, both for `both`, backend first when the frontend depends on it). The architecture docs set the decisions; on details the engineer decides, and lists every deviation and open choice in the report instead of stopping. The engineer stops only when a decision itself is wrong or missing and the choice matters (privacy, data format, public behaviour). Each feature with UI adds or updates a UI test in the suite `src/web/e2e/` (README there); Locally, agents and QA run only the UI test files they touch (`make ui-test UI_ARGS=<files>`; the local machine is old, 16 GB); the full suite runs on GitHub (`ui-test` workflow, nightly or started by hand), and QA checks its latest run. For a backend-only feature with a clear spec and no real design question, one engineer at model Opus may replace the architect step.
3. **QA** - `senior-qa-engineer` checks the acceptance criteria, runs the build and tests, and writes a report to `qa/` with a row in `qa/INDEX.md`. Effort medium, high in the critical lane. A follow-up round reviews only the diff and the routed findings.
4. **UI review (on request)** - `senior-ui-designer` (global agent) reviews how pages and controls look and behave and writes a design proposal to `architect/UI-<topic>.md`; the frontend engineer builds it. Use it when the UI feels inconsistent or before a feature with a lot of new UI. Point it at: the DS- requirements in the product spec; CSS in `src/web/src/page/page.css` and `src/web/src/edit/edit.css`; the viewing page `src/web/index.html` and the edit page in `src/web/src/edit/`; the two-column breakpoint `TWO_COLUMN_QUERY` in `src/web/src/page/splitter.ts`; existing tokens (`--card`, `--line`) and patterns (`.howto` bar, `.edit-button`); the entry bundle budget (ADR-011: nothing new in the viewing page's entry).
5. **Decision**
   - **Ready** means no Blocker or Major finding open. Minor findings stay listed in the QA report and the Waiting on column, and are fixed in the small lane, next time the feature is touched or in a batch.
   - Otherwise route each Blocker or Major finding to its **Route** and run a follow-up QA round.

Escalate to the user instead of looping when a finding needs a product decision (the spec is silent or contradictory), or when the same finding survives two fix rounds.

### Documents: one home per fact

- **Product spec:** what the app does (requirement IDs). **Technical design:** the system-wide technical baseline. **Feature file:** scope and acceptance criteria. **Architecture doc:** only the feature's decisions that the code and tests don't make obvious. **ADR:** only for a decision someone might later question.
- Don't copy a fact into a second document; link to it. Clean up existing duplication when a document is touched anyway.
- Product decisions go in the decision log of `features/README.md`. `architect/INDEX.md` lists documents and open technical questions; it does not repeat resolved product decisions.
- Live documents hold the current state only. Round lists, superseded decisions and change history go in `architect/history/<doc-name>.md`, which agents don't read unless they need the history.

## Naming

- Architecture: `architect/F-NN-<slug>.md` for a feature's design, `architect/ADR-NNN-<slug>.md` for decisions. The system-wide picture (invariants, code structure, conventions, glossary) lives in the technical design, `spec/Workout Explorer — Technical Design.md`.
- QA: `qa/F-NN-<slug>-rN.md`, where N is the review round (r1, r2, ...).
- Requirement IDs (UP-, AP-, SH-, PIN-, AC-, DS-, INF-) come from the product spec; cite them in every document.

## Releases

- Before every release, check whether a newer Caddy minor version exists (Caddy patches float automatically, minors are pinned, F-59). If one does, raise the pin in the small lane and test it before tagging. If a new Caddy **major** version exists, have `senior-requirements-engineer` add a feature "Upgrade to Caddy N" (upgrade and test) at the top of the build order in `features/README.md`, and tell the user.
- The weekly `caddy-check` workflow opens a GitHub issue when Caddy has a newer minor or major than the pin.
- The daily `unsigned-release-check` workflow opens a GitHub issue when a draft release stays unsigned for more than 3 days, and closes it once the release is published.
- Every release gets a changelog on GitHub. Once CI has created the release for the tag, set its notes with `gh release edit vX.Y.Z --notes-file <file>`. List every feature added since the previous tag (`F-NN` and one plain line each), notable fixes, and the upgrade steps (migrations, regenerate, irreversible steps). Show the notes to the user before publishing them.
