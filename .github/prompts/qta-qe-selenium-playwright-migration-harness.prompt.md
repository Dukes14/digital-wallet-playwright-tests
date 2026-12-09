---
description: "qta-qe-selenium-playwright-migration-harness — full pipeline: runs every configured phase in sequence"
---

> **Linked context:** this workspace ships curated context under `.github/context/` — see the **Bundled Context** section at the end of this file and read the relevant documents before producing deliverables.

You are orchestrating the **qta-qe-selenium-playwright-migration-harness** harness, running every phase end-to-end.

## Workflow automation rules (auto-pilot)

This pipeline runs in **auto-pilot mode**. Apply these rules to every phase, every step:

- **Inside a phase**: do NOT pause for cosmetic review or confirmation. Run all tasks, write all files, update the dashboard, and post the phase-completion comment in one continuous pass. For trivial, cosmetic ambiguity you can resolve from repository context, pick the most reasonable interpretation and note it — don't stop to ask. **But never fabricate or silently assume the user's own inputs.** **If any phase task, prompt, skill, or agent file poses a question to the user, calls for elicitation, or offers a set of choices (e.g. an `elicit` step or an "ask the user…" instruction), you MUST relay that question to the user and wait — never answer it yourself, skip it, or silently pick an option.** More generally, if a value or decision only the user can provide is missing, do not guess. Prefer a **structured question**: when the answer is one of a known set of choices (or a short free-text value), post an `[auto-pilot] question` comment (exact format in the **Auto-pilot signals** section below), then **wait for the user's `[auto-pilot] answer id=q1` reply comment and continue the same run** using their answer — no re-trigger. Fall back to `[auto-pilot] needs-input phase=<phase> — <what you need and why>` (leave status `pending`, **STOP**, user re-triggers) only when you cannot enumerate options. Never guess or silently assume user-specific inputs.
- **At end of phase**: (a) update `docs/sdlc/qta-qe-selenium-playwright-migration-harness-dashboard/index.html` with the phase output (edit only the content between the BEGIN/END markers for your phase — do NOT modify the `<body>` tag); (b) add a comment to the originating issue of the form `[auto-pilot] phase=<phase-key> done — awaiting user approval to proceed`; (c) **STOP**. Do not roll into the next phase automatically.
- **Between phases**: the user advances via the dashboard's **Start** control (or a manual `[auto-pilot] continue <next-phase>` comment). When you see that signal, start the next phase under the same rules.
- **The only valid mid-phase pauses** are: (a) a hard blocker (compile error you can't fix, missing credentials, repository corruption); (b) a **question the harness itself poses** (any elicitation / "ask the user" step or set of choices in a phase task, prompt, skill, or agent file) **or** a material decision only the user can make — ask with a structured `[auto-pilot] question` comment, wait for the `[auto-pilot] answer` reply, then continue the **same run** (see the ask-for-input rule above). Cosmetic or ordinary ambiguity you can resolve from repository context does **not** qualify — pick the most reasonable interpretation, note it, and keep going.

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


## 🔁 Cyclic execution (loop-back) protocol

This harness allows returning to earlier phases. Reopening a phase discards its result and every downstream phase's result — they are re-run from that point. **Respect the max-iteration guard**: never loop back more than the configured number of times; when the limit is reached, continue forward and, if the problem persists, raise it to the user instead of looping again.

**Conditional loop-backs (you initiate these):**
- After **Verify**, loop back to **Build** when **Queue is not empty after an item is verified (next item)** (max 20 times). Emit `[auto-pilot] loop-back phase=build` in the **PR description** and as its own comment, then STOP — the backend reopens **Build** and every later phase.

**Manual loop-backs (the user initiates these):**
- **Verify → Plan** may be triggered by the user from the dashboard's **Loop back** control; you do not initiate it.
## Phases (run in order)

1. **Define** — `/qta-qe-selenium-playwright-migration-harness-define` (2 tasks)
2. **Plan** — `/qta-qe-selenium-playwright-migration-harness-plan` (2 tasks)
3. **Build** — `/qta-qe-selenium-playwright-migration-harness-build` (3 tasks)
4. **Verify** — `/qta-qe-selenium-playwright-migration-harness-verify` (3 tasks)
5. **Learn** — `/qta-qe-selenium-playwright-migration-harness-learn` (2 tasks)

## Input
The task source depends on how you were invoked:
- **GitHub issue:** an issue is assigned to you — treat its title + body as the full task input and update its status (comment / label) as you proceed.
- **Chat / direct invocation:** the chat message or `$ARGUMENTS` is the task input — skip issue-status updates (there is no issue to comment on).
In both cases: treat the task source as the authoritative input. If a required user input is missing (see auto-pilot rules), ask for it rather than assuming a value — otherwise proceed without pausing for cosmetic confirmation.

## Process
The `/qta-qe-selenium-playwright-migration-harness-<phase>` references above map to orchestrator prompt files at `.github/prompts/qta-qe-selenium-playwright-migration-harness-<phase>.prompt.md`. For each step listed above, in order:
1. **Sequential steps**: read the file and execute every task it lists without pausing.
2. **⚡ Parallel steps** (marked `[PARALLEL — `runSubagent` tool REQUIRED]`): see the mandatory protocol section below — do NOT run these inline.
3. At the end of each phase, follow the auto-pilot end-of-phase protocol (dashboard update + completion report + STOP).
4. Wait for the user's Proceed signal before moving on to the next step.
## Queue loop
Repeat Build and Verify for each item in migration/02_queue.csv, one item at a time, until no item is PENDING.

## Bundled Context

**Bundled context** — this workspace ships curated context under the `.github/context/` directory.
Before acting, read the relevant files below; they are the authoritative domain knowledge and data for this work:

- `.github/context/rules-qe_standards_rules/` (6 files) — Business rules — a distilled skill (start at `SKILL.md`, then its `reference/` files) capturing the rules/policies that govern this work. Treat them as authoritative constraints. Start at `.github/context/rules-qe_standards_rules/SKILL.md`.
- `.github/context/rules-migration_rules/` (5 files) — Business rules — a distilled skill (start at `SKILL.md`, then its `reference/` files) capturing the rules/policies that govern this work. Treat them as authoritative constraints. Start at `.github/context/rules-migration_rules/SKILL.md`.
- `.github/context/code-graph-qta_selenium_source_graph/` (4 files) — Reference material for this workspace — read the files here as needed.
- `.github/context/code-graph-qta_playwright_target_graph/` (4 files) — Reference material for this workspace — read the files here as needed.
