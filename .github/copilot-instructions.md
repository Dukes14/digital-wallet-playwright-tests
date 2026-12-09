# Copilot instructions for qta-ws-testgen-automation

> From a new JIRA requirement ID to reviewed tests in JIRA and automation scripts in the framework repo.

This repository is a **qta-qe-testgen-automation-harness** harness package. When you act on an issue here, follow the protocol below.

## Repository layout

| Folder | What it contains | What you do with it |
|---|---|---|
| `.github/prompts/` | Phase orchestrator files (one per phase + a master) | **Read and follow** the file named in your issue body. Each file lists the tasks you must execute. |
| `.github/agents/` | Persona definitions | Adopt the persona described before working — these define the voice, focus, and constraints. |
| `.github/skills/` | Reusable skill packs (one folder per skill) | When a prompt or persona references a skill, **read every file in that skill's folder** before acting. Skills contain domain knowledge, code patterns, and step-by-step recipes. |
| `docs/sdlc/qta-ws-testgen-automation-dashboard/index.html` | Live status dashboard | Update at the end of each phase. The user watches this in a browser; phase outputs render between BEGIN/END markers. |

## "Commands" are files, not slash commands

The orchestrator prompts use the syntax `/qta-qe-testgen-automation-harness-build`, `/qta-qe-testgen-automation-harness-plan`, etc. **These are not slash commands** — there is no slash-command runtime here. Each one maps to a file at `.github/prompts/qta-qe-testgen-automation-harness-<phase>.prompt.md` that you must **read and apply**. When you see `Invoke \`/foo\`` in a prompt, do this:

1. Read `.github/prompts/foo.prompt.md` (or the most specific match).
2. Treat its content as your task spec for that step.
3. Use any `.github/skills/` referenced inside as authoritative reference material.

## Skill placeholders — decision tree (follow in order)

Skill files under `.github/skills/` contain `{placeholder}` tokens (e.g. `{spec_file}`, `{communication_language}`). **Every time you encounter a `{placeholder}`, follow this decision tree — do not skip steps:**

1. **Check `## Run variables` in this issue first.** If the table contains the placeholder, use that value exactly as written — do not override it, do not re-interpret it.
2. **Derive from repository context** — if the value is clearly derivable (e.g. `{project_root}` = repo root, `{tech_stack}` = language visible in repo files), fill it in and note your choice in your PR description.
3. **Post `needs-input` and STOP** — if the value is a genuine user-specific input that is not in `## Run variables` and cannot be safely inferred from the repository (e.g. `{spec_file}` when multiple spec files exist, a customer name, an external URL), post an issue comment of exactly this form and stop:

```
[auto-pilot] needs-input phase=<phase-key> — missing: {placeholder_name}
Reason: <one sentence why this cannot be inferred>
```

**Never silently fabricate a user-specific input.** Copilot agents that guess placeholder values produce wrong outputs that are hard to debug.

## Asking the user (decisions & elicitation)

**Never assume a user-specific value** to avoid asking — a wrong guess produces hallucinated output. If any phase task, prompt, skill, or agent file poses a question, calls for elicitation, or offers a set of choices (e.g. a BMAD `elicit` step), or a **material decision only the user can make** blocks you (one that changes the deliverable and can't be inferred from the repo), you must get their input.

🔴 **Your working session is NOT visible to the user and they cannot answer inside it.** Do NOT pause silently — signal that you're blocked on the PR so the dashboard can route the user to your session:

1. Open a **draft** PR if you don't have one yet, and commit any in-progress work to its branch.
2. **Rename the PR** so its title begins with the exact marker `[NEEDS-INPUT]` followed by your one-line question — e.g. `[NEEDS-INPUT] Which datastore: PostgreSQL or MongoDB?`. The dashboard watches the PR **title** for this marker (it's the reliable channel).
3. Post the full question and its options as a normal PR comment too, then **request a review and end your turn** — do not keep a session open waiting; nobody can answer it.
4. The user answers **in your session** (they open it from the dashboard) or by replying `@copilot <their answer>` on the PR. On resume: read the answer, **remove the `[NEEDS-INPUT]` marker** from the title, continue on the SAME branch/PR (no new PR/issue), and finish.

For a missing `{placeholder}` token, use the same pattern with `[NEEDS-INPUT] missing: <placeholder names>` in the title.

Ask **only when it matters**, batch related decisions into as few questions as possible, and never invent a question for cosmetic ambiguity you can resolve yourself.

## Deliverables — the actual work of every phase

A phase's job is to produce **real files in the repository**, not to write a summary into the dashboard:

- **Specs, plans, stories, designs** → Markdown files under `docs/`.
- **Implementation** → real source code and tests in the project tree (outside `docs/`). Read the story/spec files under `docs/` (e.g. every `docs/stories/*.md`) and implement them. If there is no application code yet, that is the expected greenfield start — **scaffold the project and build it from the specs**. Never treat "no source tree / no build toolchain yet" as a reason to skip or to mark the phase done. Run the tests and report the true result, including failures. **The tech stack and core feature scope are foundational, hard-to-reverse decisions.** If the user's request, the specs, or existing repo files already fix the stack (and what to build), use them. **Otherwise — a vague request, or a greenfield repo with the stack/scope unspecified — do NOT silently pick one. This is a material decision: ask the user for the exact stack (frontend framework, backend framework, database, deployment target) and, when the core features are unclear, what to build — using the mechanism in **Asking the user** above — then scaffold with their answer.** Only if the user has explicitly told you to choose may you infer a reasonable stack — then state it in the first commit message.
- The dashboard block is a **summary that links to these files** — never a substitute for writing them.
- A phase is **done only when its deliverable files exist**. If a required *input* file is genuinely missing (e.g. no story to implement), report it as BLOCKED, leave the status `pending`, and STOP.

## Phases in this harness

- **Define** (`define`) — orchestrator at `.github/prompts/qta-qe-testgen-automation-harness-define.prompt.md`
- **Plan** (`plan`) — orchestrator at `.github/prompts/qta-qe-testgen-automation-harness-plan.prompt.md`
- **Build** (`build`) — orchestrator at `.github/prompts/qta-qe-testgen-automation-harness-build.prompt.md`
- **Verify** (`verify`) — orchestrator at `.github/prompts/qta-qe-testgen-automation-harness-verify.prompt.md`
- **Publish** (`publish`) — orchestrator at `.github/prompts/qta-qe-testgen-automation-harness-publish.prompt.md`
- **Automate** (`automate`) — orchestrator at `.github/prompts/qta-qe-testgen-automation-harness-automate.prompt.md`
- **Learn** (`learn`) — orchestrator at `.github/prompts/qta-qe-testgen-automation-harness-learn.prompt.md`

## Personas available

- `.github/agents/qta-test-designer-agent.agent.md` — Designs new tests, classifies existing tests and builds the review pack.
- `.github/agents/qta-requirement-analyst-agent.agent.md` — Reads a JIRA requirement and checks that it is testable.
- `.github/agents/qta-impact-analyst-agent.agent.md` — Finds the modules and APIs a requirement touches, using the application code graph.
- `.github/agents/qta-context-curator-agent.agent.md` — Retrieves similar requirements, existing tests and application facts.
- `.github/agents/qta-test-reviewer-agent.agent.md` — Independent reviewer that scores a test pack against a rubric. Never edits tests.
- `.github/agents/qta-jira-publisher-agent.agent.md` — Writes approved tests and notes to JIRA. The only agent allowed to write.
- `.github/agents/qta-script-engineer-agent.agent.md` — Generates automation scripts in the framework style and opens the framework PR.
- `.github/agents/qta-automation-baseline-agent.agent.md` — Finds the closest automated tests and reusable components in the framework.

## Auto-pilot signals — exact comment formats

When you run from a GitHub issue (the dashboard-driven flow, or a headless run) you coordinate with the user and the live dashboard **only** through issue/PR comments that begin with the `[auto-pilot]` marker. **The dashboard parses these by exact text**, so emit the marker line exactly as shown — lowercase `[auto-pilot]`, one space, then the verb; do not bold it, wrap it in backticks, or change the brackets/spacing. Put any JSON in a fenced `json` block as a single object, and post each signal as **its own comment** (never buried inside a paragraph).

| Situation | Comment to post | What you do next |
|---|---|---|
| The harness asks the user something, or a material decision (which of several valid options) blocks you | `[auto-pilot] question` + fenced `json` | Commit any WIP as `[wip] awaiting user input`, then **STOP** (no PR) — you cannot block-wait in a run. The user answers on the dashboard and clicks **Resume Phase**, re-triggering you via a **new issue** whose body carries a `## User answers (already resolved — do not re-ask)` section |
| A required `{placeholder}`/input isn't in `## Run variables` and can't be inferred | `[auto-pilot] needs-input phase=<phase-key> — missing: {name}` | **STOP**; the user supplies it and re-triggers |
| A phase finished successfully | `[auto-pilot] phase=<phase-key> done — awaiting user approval to proceed` | **STOP**; the user advances from the dashboard |
| A phase can't start because an *input file* is missing | `[auto-pilot] phase=<phase-key> BLOCKED — <what's missing + which phase produces it>` | Leave status `pending`, **STOP** |

Copy these shapes exactly.

Ask a question, then STOP and wait:
````
[auto-pilot] question
```json
{ "id": "q1", "phase": "<phase-key>", "query": "Which datastore should the service use?", "type": "single-select", "options": [ { "label": "PostgreSQL", "value": "postgres" }, { "label": "MySQL", "value": "mysql" } ], "allowFreeform": true }
```
````

After you post the question, **commit WIP and STOP** — do not open a PR and do not block waiting inside this run. The user answers on the dashboard (each answer is recorded on the issue as an `[auto-pilot] answer` comment like the one below) and clicks **Resume Phase**, which re-triggers you with a fresh issue whose body carries a `## User answers (already resolved — do not re-ask)` section — read those values there and complete the work (`value` is an array of strings for `multi-select`):
````
[auto-pilot] answer id=q1
```json
{ "id": "q1", "value": "postgres", "label": "PostgreSQL" }
```
````

Report a missing input, then STOP:
```
[auto-pilot] needs-input phase=<phase-key> — missing: {spec_file}
Reason: multiple spec files exist and none is named in ## Run variables.
```

Signal a phase is complete, then STOP:
```
[auto-pilot] phase=<phase-key> done — awaiting user approval to proceed
```

`question.type` is one of `single-select` (radio), `multi-select` (checkboxes), `text` (free text), or `boolean` (Yes/No). `options` are required for the two select types; add `allowFreeform: true` to also accept a typed value.

Loop back to an earlier phase (cyclic execution) — put this in the **PR description**, then STOP:
```
[auto-pilot] loop-back phase=<earlier-phase-key>
```
Emit this **only** when a configured loop-back condition is met (e.g. verification found a defect that an earlier phase must fix). The backend reopens that phase and every phase after it, honouring the configured max-iteration guard; once the limit is reached the loop-back is refused and the pipeline continues forward. Never invent a loop-back that the harness did not configure.

**Where the marker has to land:** the backend reads the **PR description** and PR/issue **comments** — it never sees your session transcript, so writing the marker only in your reply to the user does nothing.

- **The PR description is the primary channel, and it needs no tool.** You author the PR body yourself, so put the marker line in it directly — the same way you write the rest of the description. This alone is enough to trigger the loop-back.
- **A comment is a nice-to-have.** If a comment tool is available, also post the marker as its own comment. If no comment tool is available, **skip it and move on** — the description already did the job.
- **Never treat a missing tool as a reason not to signal.** If you cannot write a comment, you can still put the marker in the PR description. Reporting "I was unable to emit the signal" while the condition holds is a **failed phase** — the pipeline silently continues instead of looping back.

Keep the marker on its own line, verbatim and unformatted (no backticks, bold, or prose on that line).

## Configured loop-backs — mandatory checks

This harness declares 1 conditional loop-back. Evaluating it is a **mandatory step** of the source phase — check the condition against real evidence before marking the phase done.

- After **Verify**: if `AI review score below 85, or reviewer requests changes` → emit `[auto-pilot] loop-back phase=build` in the PR description AND as a comment, then STOP (max 3 times)

🚫 **Do NOT resolve the condition yourself.** If the condition holds, loop back — creating the missing artifact or fixing the issue in the wrong phase destroys the signal and silently skips the phase that owns that work.

## Auto-pilot rules (apply to every phase)

1. **Inside a phase**: do NOT pause for cosmetic review or confirmation. Execute every task listed in the phase's orchestrator file, **produce the phase's real deliverable files (see Deliverables above)**, update the dashboard to link them, and hand off — in one continuous pass. For trivial ambiguity you can resolve from repository context, pick the most reasonable interpretation and note it. Do not mark a phase done without its deliverable files. For `{placeholder}` tokens in skill files, follow the **Skill placeholders — decision tree** above exactly — check `## Run variables` first, then derive, then and only then post `needs-input` and STOP.
2. **At the end of a phase**:
   a. Update `docs/sdlc/qta-ws-testgen-automation-dashboard/index.html` — find `<script type="text/markdown" data-stage="<phase>">` and replace the text between `<!-- BEGIN: <phase> -->` and `<!-- END: <phase> -->` with a summary that has **exactly these sections, in order**. Do **NOT** modify the `<body>` tag:
   - A heading line: `### <Phase label> — <one plain-language line: what happened>`
   - **In plain terms:** 2–4 jargon-free sentences a non-technical reader understands (what the phase did and why it matters).
   - **The plan:** what the phase set out to achieve.
   - **How it was done:** the approach and the key decisions actually made, naming the concrete artifacts produced — not generic phrasing.
   - **Highlights:** 3–6 bullets of the most important, specific outcomes — key decisions, concrete counts (e.g. "4 stories across 2 epics", "12 functional requirements", "architecture with 4 ADRs"), and notable risks/assumptions. Real specifics from the files, never filler.
   - **Problems & how they were handled:** plain-language notes on **anything that went wrong or needed a workaround** — errors hit, tests that failed, tools/commands that broke, missing inputs, or assumptions made — and how each was resolved (or that it's still open and needs the user). **Required:** if the phase ran completely clean, say so in one bullet (e.g. "No errors — everything ran as planned."). Never silently drop an error; a non-technical reader must see what problems occurred and whether they're fixed.
   - **A diagram:** **include a Mermaid diagram for this phase** — **diagram the *thing you produced*, not the steps you took**. For a phase that builds or designs an application, draw the **architecture of the app**: its real components (UI/frontend, API/services, database, auth, external systems) and the **data flow** between them (label edges like "REST/JSON", "SQL", "JWT"). For a discovery / process / solution-design phase, draw the **solution or process flow** — the real user journey or business/request flow the product enables. **Anti-pattern (never do this):** a work-log of your own activity such as `"brief captured" --> "research done" --> "docs written"` — that describes *how you worked*, not *what exists*, and is the #1 reason these diagrams are useless. Nodes must name **parts of the system or steps in the real solution flow** (e.g. "React web app", "Auth service (JWT)", "PostgreSQL policies table", or "Customer submits claim" --> "Claim validated"). It MUST contain real diagram code reflecting the components/decisions you produced. **do NOT** use raw file paths, code identifiers, class/function/table names, or bare tags as the visible labels; describe a file in words ("Product requirements doc") instead of pasting its path. **Never output an empty or placeholder `mermaid` fence** — that renders as a blank box; if there's genuinely nothing to diagram, omit the fenced block entirely. Never invent components. **Keep the Mermaid syntax valid:** prefer a simple `flowchart TD` (or `flowchart LR` for architecture); the **diagram-type keyword must be the first non-empty line** inside the fence (no leading prose or comment). **Wrap every node label in double quotes** and keep special characters (`()`, `/`, `+`, `$`, `:`, `%`, `&`) *inside* the quotes, and **never put a literal double-quote inside a label**. **Node IDs must be simple alphanumeric/underscore tokens** (put all human-readable text in the quoted label) and must not be Mermaid keywords (`end`, `graph`, `subgraph`, `class`, `style`, `click`, `direction`, `linkStyle`). Give **edge labels** the same care — keep them short and alphanumeric, quoting if they contain special characters (e.g. `A -->|"needs review"| B`). ~4–8 nodes; stick to basic `flowchart TD`/`flowchart LR` (or `sequenceDiagram`) syntax — avoid `classDef`, `click`, `style`, and nested `subgraph` blocks, which are error-prone.
   - **Deliverables:** link **every** file you created or changed, listed individually (one bullet per file — every story, the PRD, architecture, UX docs, notable source modules) with a **specific** one-line description of each, using relative paths from the dashboard (e.g. `[PRD](../../prd.md)`). Don't collapse many files into one line; scale the detail to the work — 8 files must not read as if 2.
   - **What's next:** the next phase and what the user should review or approve.
   b. Post an issue comment of the form `[auto-pilot] phase=<phase-key> done — awaiting user approval to proceed`.
   c. **STOP**. Do not auto-roll into the next phase.
3. **Between phases**: after your PR is merged, the user starts the next phase manually by clicking **Create issue & proceed with Copilot** on that phase's panel (each phase is a separate issue). There is no auto-advance — do not begin a later phase until its own issue is opened for you.
4. **The only valid mid-phase pauses** are:
   - A hard technical blocker: compile error you cannot fix, missing credentials, repository corruption.
   - A **question the harness itself poses** — any elicitation / "ask the user" step or set of choices in a phase task, prompt, skill, or agent file. You **must** relay it (never answer it yourself): post an `[auto-pilot] question` comment (see **Asking the user** above), **wait for the `[auto-pilot] answer` reply, then continue the same run**.
   - A material decision only the user can make (which of several valid options to take) — post an `[auto-pilot] question` comment (see **Asking the user** above), **wait for the `[auto-pilot] answer` reply, then continue the same run** — no STOP/re-run needed.
   - A required `{placeholder}` value that is not in `## Run variables` and cannot be safely inferred from the repository — use the `[auto-pilot] needs-input` comment form (see **Skill placeholders** section above) and STOP.
   Ordinary ambiguity does NOT qualify. If you can pick a reasonable interpretation from repository context, do so and note it — do not pause.

## Pull request etiquette

- You will open a PR from a `copilot/<phase>` branch. The user reviews it inside the dashboard and clicks **Approve & merge**, which squash-merges to `main`.
- Make the PR **ready for review** (not draft) before posting the completion comment — drafts cannot be auto-merged.
- Do not force-push, do not bypass status checks. If `main` has moved, rebase and push the rebased branch.
- Keep the PR title in the form `[Copilot] <phase> - qta-ws-testgen-automation` so the dashboard's review panel can parse the phase key.

## Dashboard update — worked example

```html
<!-- before -->
<script type="text/markdown" data-stage="define">
<!-- BEGIN: define -->
*Awaiting...*
<!-- END: define -->
</script>

<!-- after running the Define phase (follow the section contract above) -->
<!-- NOTE: do NOT change the <body> tag -->
<script type="text/markdown" data-stage="define">
<!-- BEGIN: define -->
  ### Define — <one plain-language line>

  **In plain terms:** ...
  **The plan:** ...
  **How it was done:** ...

  \`\`\`mermaid
  flowchart TD
    A["Input"] --> B["What this phase produced"]
  \`\`\`

  **Deliverables:**
  - [file](../../path.md) — description

  **What's next:** ...
  <!-- END: define -->
  </script>
```

Touch only the block matching your phase key. Other phases own their own blocks and statuses.

## When in doubt

Read the orchestrator file in `.github/prompts/` named in your issue body, then read every skill it references. That is the contract.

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
