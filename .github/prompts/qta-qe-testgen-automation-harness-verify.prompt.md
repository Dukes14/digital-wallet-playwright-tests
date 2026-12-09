---
description: "Verify phase — orchestrates the configured tasks in sequence"
---

> **Linked context:** this workspace ships curated context under `.github/context/` — see the **Bundled Context** section at the end of this file and read the relevant documents before producing deliverables.

You are orchestrating the **Verify** phase of the `qta-qe-testgen-automation-harness` harness.


## 🔁 Loop-back check — MANDATORY, evaluate at the right moment
This phase has a conditional loop-back. For each condition below, determine **when** you can evaluate it:

- **Can be checked RIGHT NOW** (e.g. "file X is missing", "doc Y was not created by the previous phase") → evaluate immediately, before starting any tasks. If it holds → emit the loop-back signal and STOP — do NOT proceed to the tasks below.
- **Requires this phase to run first** (e.g. "tests fail", "build errors", "coverage below threshold") → run the phase tasks first, then evaluate this condition before posting the done signal. If it holds → emit the loop-back signal instead of done.

Every condition must get an explicit outcome — either the loop-back signal or a one-line "does not hold: <what you checked>". **Saying nothing is a failed phase.**

- **Check:** **AI review score below 85, or reviewer requests changes**
  - **If it HOLDS** → emit `[auto-pilot] loop-back phase=build` **in the PR description AND as its own comment**, then STOP. The backend reopens **build** and every later phase (max 3 times; past the limit the loop-back is refused and the pipeline moves forward).
  - **If it does NOT hold** → state that in one line, naming what you checked (e.g. "no loop-back — the file exists"), then finish normally.

**Rules:**
- 🚫 **Do NOT resolve the condition yourself.** If it holds, loop back. Creating the missing artifact or fixing the issue here destroys the signal and silently skips the phase that owns that work.
- For conditions you evaluate pre-flight: judge them on the repository state before any of your own writes. If your own work would make the condition false, it still **holds**.
- Only emit a loop-back listed above — never invent one.
- **The marker must land in the PR description** — the backend reads that and PR/issue comments, never your session transcript. You author the PR body yourself, so no tool is needed: write the marker line into the description directly. That alone triggers the loop-back.
- **Also post it as a comment if you can, but never block on it.** No comment tool available? Skip the comment — the description is sufficient. Saying "I could not emit the signal" while the condition holds is a **failed phase**: the pipeline moves on instead of looping back.
- Emit the marker on its own line, verbatim, unformatted — no backticks, bold, or surrounding prose on that line.
## Workflow automation rules (auto-pilot)

- Do NOT pause for cosmetic review or confirmation between tasks in this phase. Run them all, write their real file outputs, update the dashboard, then STOP. **Never fabricate or silently assume the user's own inputs.** If a value the user must supply is missing — a `{placeholder}` with no value, or a required decision you cannot safely derive from the repository — post an `[auto-pilot] needs-input phase=verify — <what you need>` comment and **STOP** so the user can supply it from the dashboard and re-trigger. Trivial, cosmetic choices you can resolve from repo context don't require asking.
- A phase is **done only when its tasks' real deliverables exist as files in the repository** — not when the dashboard block is edited. The dashboard edit is the last step, never the deliverable itself.
- **Missing-precondition guard:** the only valid reason to block is a missing *input file* — e.g. an implementation command has no story/spec/design files under `docs/` to build against. An **empty or docs-only repository is NOT a blocker**: for an implementation phase it is the expected greenfield starting point, so you must CREATE the application source tree and build toolchain from the specs — never treat "there is no source code / no build toolchain yet" as a reason to skip or mark the phase done. When (and only when) a genuine input file is missing, post an issue comment of the form `[auto-pilot] phase=verify BLOCKED — <which input file is missing and which earlier phase should have produced it>` and STOP. Never fabricate the missing input or claim work you did not do.
- When the phase genuinely completes, post an issue comment of the form `[auto-pilot] phase=verify done — awaiting user approval to proceed`.
- The user advances to the next phase from the workspace dashboard. Do not start a follow-up phase yourself.
- The only valid mid-phase pauses are a hard blocker (compile error you can't fix, missing credentials, repo corruption, or a missing precondition as above) **and a material decision the user has not made** — most importantly the **tech stack or core feature scope** on a greenfield or vague request. Do not silently assume those: post an `[auto-pilot] question` comment and **wait for the `[auto-pilot] answer`** before scaffolding. For ordinary, cosmetic ambiguity you can resolve from repo context, pick the most reasonable interpretation and note it.

## Tasks (run in order)

1. `/qta_ai_review_task` — Score the pack with the rubric before the human review.

## Input
The task is described in the GitHub issue assigned to you (or the chat request). Treat that as the input for this phase.

## Process
The `/<task>` references above are **not slash commands** — each maps to a file at `.github/prompts/<task>.prompt.md` (or `.github/prompts/qta-qe-testgen-automation-harness-<task>.prompt.md`). For each task listed above, in order:
1. Read its prompt file at `.github/prompts/<task>.prompt.md` and execute every step it lists.
2. If the task's prompt file references `.github/skills/<name>/` or `.github/agents/<name>.agent.md`, **read those files first** — they contain the domain knowledge and persona constraints you must apply. If a referenced skill or agent file is missing from the repo, note that explicitly in your output and proceed as best you can rather than silently skipping the work.
3. **Persist the task's output as real repository files** (see Artifacts below) — actual code, tests, and documents, not a description of what you would do.
4. Move straight to the next task — no intermediate review. Adapt input from the previous step's output as needed.

## Artifacts (write real files — this is the actual work)
Each task's output MUST be written as real files in the repository so the next phase — and the next agent — can build on them:
- **Specs, plans, stories, designs** → Markdown files under `docs/` (e.g. `docs/prd.md`, `docs/stories/<id>.md`, `docs/architecture.md`, `docs/ux/<name>.md`). One file per artifact, not a single blob.
- **Implementation** → real source code and tests **in the project tree, outside `docs/`**. Read the story/spec files under `docs/` (e.g. every `docs/stories/*.md`) and implement them:
    - If the repo has no application code yet, **scaffold the project first** (package manager manifest, source dirs, test setup, config per the architecture doc), then implement the stories against it. A docs-only repo means "build the app from these specs," not "nothing to build."
    - Produce working code **and** tests for each story you implement; actually run the tests/linters and report the true result, including any failures. Do not report a story as done without its code committed.
    - If you cannot implement everything in one pass, implement what you can, commit it, and list the remaining stories explicitly in the phase summary — do not silently mark the whole phase done.
- Before starting, verify the inputs this phase depends on **exist as files** (e.g. an implementation phase needs its story/spec files under `docs/`). Only a missing *input file* is a blocker — see the missing-precondition guard above. Do not invent inputs, and do not treat a missing source tree as a blocker.
- The dashboard block below is a human-readable **summary that links to these files**; it is never a substitute for writing them.

## Self-verify before marking done (hard gate)
Before you write the dashboard summary, confirm **every** box below. If any fails, do NOT mark the phase done — fix it, or report honestly (post the `[auto-pilot]` BLOCKED / needs-input comment) and leave the status `pending`.

- [ ] **Every task above produced its real deliverable file(s)** — you can name each path and it exists on disk (specs/plans under `docs/`, code and tests in the project tree). No task was silently skipped.
- [ ] **Nothing is fabricated:** every claim, count, artifact, and diagram node in the summary maps to a real file or a decision you actually made. If you can't point to the file, don't claim it.
- [ ] **For an implementation phase:** you actually ran the tests/linters and are reporting their true result — including any failures — not an assumed "passing".
- [ ] **Unfinished work is listed explicitly:** any story/task you could not complete is named in the summary, not dropped. Partial ≠ done.
- [ ] **The "Problems & how they were handled" section is present** — any error, failed test, or workaround is described in plain language (or a single "no errors" bullet if it ran clean). No error was silently dropped.
- [ ] **The Mermaid diagram (if included) is non-empty and valid** — it depicts the **system architecture** (components + data flow) or the **solution/process flow** this phase produced, **not a log of the steps you took**; real nodes/edges with plain-language labels naming parts of the system or steps in the real flow (not raw file paths, code identifiers, or bare tags), double-quoted, no placeholder fence.
- [ ] **This was a genuine completion, not "the dashboard block is edited"** — the deliverables are the work; the dashboard edit is only the last step.
- [ ] **Loop-back decision is stated explicitly:** for EVERY conditional loop-back listed in "Loop-back check" above, you checked its condition against real evidence and — judged against the repository **as you found it**, never after your own edits, and **without resolving the condition yourself** — then either emitted `[auto-pilot] loop-back phase=<key>` in the PR description and as a comment, **or** wrote one line in the summary naming the condition and why it does not hold (e.g. "no loop-back — `docs/x.md` exists"). Silence is not an answer: if you cannot point to the check you performed, this box is **not** ticked and the phase is **not** done.

Only when all boxes are checked may you proceed to the dashboard update and the completion comment.

## Dashboard update (only after the real files exist)
Once this phase's deliverable files are written, update the dashboard so the **Verify** step flips from pending to done. **This dashboard is the human-facing face of the whole project — a non-technical reader must be able to understand what happened from it alone.**

1. Open `docs/sdlc/qta-qe-testgen-automation-harness-dashboard/index.html`.
2. Find the block `<script type="text/markdown" data-stage="verify">`.
3. Replace everything between `<!-- BEGIN: verify -->` and `<!-- END: verify -->` (keep the markers in place) with a summary that has **exactly these sections, in order**:
   - A heading line: `### Verify — <one plain-language line: what happened>`
   - **In plain terms:** — 2–4 jargon-free sentences a non-technical reader understands (what this phase did and why it matters).
   - **The plan:** — what this phase set out to achieve.
   - **How it was done:** — the approach and the key decisions actually made, naming the concrete artifacts you produced (real docs/stories) — not generic phrasing.
   - **Highlights:** — 3–6 bullets of the most important, specific outcomes of this phase: key decisions, concrete counts (e.g. "4 stories across 2 epics", "12 functional requirements", "architecture with 4 ADRs"), and notable risks or assumptions. Real specifics pulled from the files — never filler.
   - **Problems & how they were handled:** — plain-language notes on **anything that went wrong or needed a workaround** during this phase: errors hit, tests that failed, tools/commands that broke, missing inputs, or assumptions you had to make — and how each was resolved (or that it is still open and needs the user's attention). This section is **required**: if the phase ran completely clean, write a single bullet saying so (e.g. "No errors — everything ran as planned."). Never silently drop an error; a non-technical reader must be able to see what problems occurred and whether they are fixed.
   - **A diagram** — **include a Mermaid diagram for this phase** (draw a TEST-FLOW or coverage map of the system under test — what is exercised and how the checks flow); it almost always aids understanding. **Diagram the *thing you produced*, not the steps you took to produce it.** For a phase that builds or designs an application, that means an **architecture diagram of the app** — its real components (UI/frontend, API/services, database, auth, external systems) and the **data flow** between them (label edges like "REST/JSON", "SQL", "JWT"). For a discovery / process / solution-design phase, that means the **solution or process flow** — the real user journey or business/request flow the product enables. **Anti-pattern (do NOT do this):** a work-log of your own activity such as `"brief captured" --> "research done" --> "problems defined" --> "docs written"`; that describes *how you worked*, not *what exists*, and is the #1 reason these diagrams are useless. Nodes should name **parts of the system or steps in the real solution flow** (e.g. "React web app", "Auth service (JWT)", "PostgreSQL policies table", or for a flow "Customer submits claim" --> "Claim validated"), using present-tense system/solution language. It MUST contain real diagram code that reflects the components/decisions you produced. **do NOT** use raw file paths, code identifiers, class/function names, table names, or bare tags as the visible labels (that is a top reason diagrams read as gibberish). If you want to reference a file, describe it in words ("Product requirements doc") rather than pasting its path. **Never output an empty or placeholder `mermaid` fence** — an empty fence renders as a blank box; if you genuinely have nothing to diagram, omit the fenced block entirely. Never invent components, files, or steps that don't exist. **Keep the Mermaid syntax valid:** prefer a simple `flowchart TD`; the **diagram-type keyword must be the first non-empty line** inside the fence (no leading prose or comment). **Wrap every node label in double quotes** and keep special characters (`()`, `/`, `+`, `$`, `:`, `%`, `&`) *inside* the quotes — unquoted labels are the #1 cause of render errors — and **never put a literal double-quote inside a label**. **Node IDs must be simple alphanumeric/underscore tokens** (put all human-readable text in the quoted label) and must not be Mermaid keywords (`end`, `graph`, `subgraph`, `class`, `style`, `click`, `direction`, `linkStyle`). Give **edge labels** the same care as node labels — keep them short and alphanumeric, and quote them if they contain special characters (e.g. `A -->|"needs review"| B`). Keep it to ~4–8 nodes and stick to basic `flowchart TD` (or `sequenceDiagram`) syntax — avoid `classDef`, `click`, `style`, and nested `subgraph` blocks, which are error-prone.
   - **Deliverables:** — link **every** file you created or changed, listed individually (one bullet per file — every story, the PRD, architecture, UX docs, each source module of note), using relative paths from the dashboard (e.g. `[PRD](../../prd.md)`, `[Story 1: …](../../stories/story-1.md)`) with a **specific** one-line description of what each contains. Do not collapse many files into a single line, and scale the detail to the work — a phase that wrote 8 files must not read as if it wrote 2.
   - **What's next:** — the next phase and what the user should review or approve.
4. Do **NOT** modify the `<body>` tag. If the phase was blocked, do NOT fill in the summary — post the BLOCKED comment instead.
5. Post the auto-pilot completion (or BLOCKED) comment on the issue (see Workflow automation rules above).

Write only what genuinely happened — the summary and diagram must describe real work and real files, never fabricated ones. Do **not** touch any other phase's block or status attribute — every phase owns only its own `data-stage="verify"` block.

### Worked example (a good summary block — adapt to your phase, never copy the specifics)
The example below is a *Planning* phase for illustration. Match this **shape and specificity** — real counts, named files, a valid diagram — but write only what actually happened in **your** phase:

````markdown
### Planning — turned the PRD into 4 build-ready stories across 2 epics

**In plain terms:** We split the product idea into small, clearly-scoped pieces of work and decided how the app fits together, so the build phase can pick them up one at a time. Nothing is coded yet — this is the blueprint everyone agreed on.

**The plan:** Convert the approved PRD into a system architecture plus a prioritized, estimate-tagged backlog the build phase can execute story by story.

**How it was done:** Read `docs/prd.md`, derived a component architecture (`docs/architecture.md`, 3 ADRs), then sliced the scope into 4 vertical stories under `docs/stories/`. Key call: chose PostgreSQL over MySQL for native JSONB (recorded as ADR-002).

**Highlights:**
- 4 stories across 2 epics (Authentication, Billing)
- PostgreSQL chosen over MySQL for JSONB support (ADR-002)
- Auth story flagged highest-risk — external OAuth dependency
- 3 ADRs captured; no open blockers

**Problems & how they were handled:**
- Initial draft of the checkout story mixed two flows; split it into a clean checkout story and a separate invoices story.
- No other errors — planning ran as expected.

```mermaid
flowchart LR
  User["Customer (web browser)"] -->|"HTTPS"| Web["React web app"]
  Web -->|"REST / JSON"| API["Node.js API"]
  API -->|"verifies"| Auth["Auth service (OAuth + JWT)"]
  API -->|"SQL"| DB["PostgreSQL (JSONB)"]
  API -->|"charges"| Pay["Stripe billing (external)"]
```

**Deliverables:**
- [Architecture](../../architecture.md) — component diagram, data model, and 3 ADRs
- [Story 1: OAuth login](../../stories/story-1.md) — sign-in via provider, acceptance criteria + estimate
- [Story 2: Session handling](../../stories/story-2.md) — token refresh & logout flows
- [Story 3: Checkout](../../stories/story-3.md) — cart-to-payment happy path
- [Story 4: Invoices](../../stories/story-4.md) — PDF generation and history list

**What's next:** Build phase — review the 4 stories and approve to start implementation.
````

Notice the diagram above shows the **application's architecture** — real components and the data flow between them — not "read PRD → wrote stories". A **discovery / process / solution-design** phase should instead show the **solution or process flow**, e.g.:

````markdown
```mermaid
flowchart TD
  A["Customer starts a claim"] --> B["Uploads policy & documents"]
  B --> C{"Documents valid?"}
  C -->|"No"| D["Customer asked to re-upload"]
  C -->|"Yes"| E["Claim routed to an agent"]
  E --> F["Agent reviews & decides"]
  F --> G["Customer notified of outcome"]
```
````

## Sync to git (mandatory)
After the dashboard is updated, commit the phase output to `main` and push to the `origin` git remote. This keeps the cloned workspace in sync after every phase so collaborators see progress live.

```bash
# Skip if there's nothing to commit (re-running the phase with no new artefacts).
if git diff --quiet HEAD && [ -z "$(git ls-files --others --exclude-standard)" ]; then
  echo "Nothing to commit for Verify"
else
  git add -A
  git commit -m "qta-qe-testgen-automation-harness: Verify phase complete"
  # Rebase onto remote main to absorb any peer commits before pushing.
  git pull --rebase origin main || { echo "Rebase conflict — stop and ask the user"; exit 1; }
  git push origin main
fi
```

Rules:
- Target branch is always `main`. Do **not** branch or push elsewhere.
- Never use `--force` / `--no-verify`. If a hook fails, fix the underlying issue.
- On rebase conflict, **abort and surface to the user** — never auto-resolve.
- If the remote isn't reachable (offline / auth issue), keep the local commit and tell the user to push manually once unblocked.



## Bundled Context

**Bundled context** — this workspace ships curated context under the `.github/context/` directory.
Before acting, read the relevant files below; they are the authoritative domain knowledge and data for this work:

- `.github/context/rules-qe_standards_rules/` (6 files) — Business rules — a distilled skill (start at `SKILL.md`, then its `reference/` files) capturing the rules/policies that govern this work. Treat them as authoritative constraints. Start at `.github/context/rules-qe_standards_rules/SKILL.md`.
- `.github/context/rules-jira_conventions_rules/` (3 files) — Business rules — a distilled skill (start at `SKILL.md`, then its `reference/` files) capturing the rules/policies that govern this work. Treat them as authoritative constraints. Start at `.github/context/rules-jira_conventions_rules/SKILL.md`.
- `.github/context/wiki-app_context_wiki/` (8 files) — Wiki knowledge base — **start at `index.md`** (the routing map that indexes every topic), then open the specific pages it points to under `wiki/`. Treat these as authoritative reference documentation and cite them when they answer a question. Start at `.github/context/wiki-app_context_wiki/index.md`.
- `.github/context/kb-jira_requirements_kb/` (1 file) — Knowledge-base snapshot — source documents under this folder; read them directly as reference. When running **locally**, prefer the live KB retrieval tool (MCP) for semantic search over the full embeddings; this file snapshot is the offline/remote fallback (the live tool is not available in remote GitHub execution).
- `.github/context/kb-jira_testcases_kb/` (1 file) — Knowledge-base snapshot — source documents under this folder; read them directly as reference. When running **locally**, prefer the live KB retrieval tool (MCP) for semantic search over the full embeddings; this file snapshot is the offline/remote fallback (the live tool is not available in remote GitHub execution).
- `.github/context/kb-automated_tests_catalog_kb/` (1 file) — Knowledge-base snapshot — source documents under this folder; read them directly as reference. When running **locally**, prefer the live KB retrieval tool (MCP) for semantic search over the full embeddings; this file snapshot is the offline/remote fallback (the live tool is not available in remote GitHub execution).
- `.github/context/code-graph-qta_app_code_graph/` (4 files) — Reference material for this workspace — read the files here as needed.
- `.github/context/code-graph-qta_automation_framework_graph/` (4 files) — Reference material for this workspace — read the files here as needed.

**Knowledge Base (live retrieval)** — when running **locally**, a `knowledge-base` MCP server is configured (see `kb-retrieval-mcp/`). Call its `knowledge_retrieval(query, collection_name)` tool for semantic search over: `jira_requirements_kb_2480_1796731372214.kb`, `jira_testcases_kb_2481_1796731076501.kb`, `automated_tests_catalog_kb_2483_1796731205372.kb`. It needs the Qdrant/Azure credentials in `kb-retrieval-mcp/.env` (see that folder's README). In **remote GitHub execution** the tool is unavailable — read the `.github/context/kb-<name>/` document snapshot instead.
