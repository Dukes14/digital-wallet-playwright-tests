# qta-ws-testgen-automation
> From a new JIRA requirement ID to reviewed tests in JIRA and automation scripts in the framework repo.
> Workspace bundling the **qta-qe-testgen-automation-harness** harness.

## Open in your editor

This package works with both editors out of the box:

- **Claude Code** — open this folder; the slash commands below activate automatically.
- **VS Code + GitHub Copilot** — same workflow (uses `.github/prompts/`).

## Run the full pipeline

```
/qta-qe-testgen-automation-harness
```

This invokes the master orchestrator and walks every configured phase in order, pausing for human review between major handoffs.

## Run a single phase

| Phase | Slash command | Tasks inside |
|---|---|---|
| Define | `/qta-qe-testgen-automation-harness-define` | `/qta_fetch_requirement_task`, `/qta_clarify_gaps_task` |
| Plan | `/qta-qe-testgen-automation-harness-plan` | `/qta_retrieve_context_task`, `/qta_impact_analysis_task`, `/qta_classify_existing_tests_task` |
| Build | `/qta-qe-testgen-automation-harness-build` | `/qta_design_tests_task`, `/qta_build_review_pack_task` |
| Verify | `/qta-qe-testgen-automation-harness-verify` | `/qta_ai_review_task` |
| Publish | `/qta-qe-testgen-automation-harness-publish` | `/qta_publish_to_jira_task`, `/qta_verify_publish_task` |
| Automate | `/qta-qe-testgen-automation-harness-automate` | `/qta_find_automation_base_task`, `/qta_generate_scripts_task`, `/qta_open_framework_pr_task`, `/qta_smoke_run_task` |
| Learn | `/qta-qe-testgen-automation-harness-learn` | `/qta_testgen_learn_task` |

## Tasks reference

### Define

#### `/qta_fetch_requirement_task`

**Persona**: `qta_requirement_analyst_agent`

Fetch the JIRA requirement.

#### `/qta_clarify_gaps_task`

**Persona**: `qta_requirement_analyst_agent`

Find gaps and ask the business owner when testability is below 70.

### Plan

#### `/qta_retrieve_context_task`

**Persona**: `qta_context_curator_agent`

Retrieve similar requirements, tests and application facts.

#### `/qta_impact_analysis_task`

**Persona**: `qta_impact_analyst_agent`

Find impacted modules and rate the risk.

#### `/qta_classify_existing_tests_task`

**Persona**: `qta_test_designer_agent`

Classify related existing tests as REUSE, UPDATE, OBSOLETE or GAP.

### Build

#### `/qta_design_tests_task`

**Persona**: `qta_test_designer_agent`

Design NEW tests for every GAP and risk, and the revised text for every UPDATE.

#### `/qta_build_review_pack_task`

**Persona**: `qta_test_designer_agent`

Build the review pack and open the pull request for human review.

### Verify

#### `/qta_ai_review_task`

**Persona**: `qta_test_reviewer_agent`

Score the pack with the rubric before the human review.

### Publish

#### `/qta_publish_to_jira_task`

**Persona**: `qta_jira_publisher_agent`

Insert NEW and update changed tests in JIRA after approval.

#### `/qta_verify_publish_task`

**Persona**: `qta_jira_publisher_agent`

Re-read the story links in JIRA and confirm counts match the log.

### Automate

#### `/qta_find_automation_base_task`

**Persona**: `qta_automation_baseline_agent`

Find the closest automated tests and reusable components.

#### `/qta_generate_scripts_task`

**Persona**: `qta_script_engineer_agent`

Generate scripts in the framework style, tagged with JIRA keys.

#### `/qta_open_framework_pr_task`

**Persona**: `qta_script_engineer_agent`

Commit to branch qe/<ID> and open a pull request in the framework repo.

#### `/qta_smoke_run_task`

**Persona**: `qta_script_engineer_agent`

Run the new scripts once and report the result.

### Learn

#### `/qta_testgen_learn_task`

**Persona**: `qta_test_designer_agent`

Capture reviewer edits and update the catalog and notes.

## Personas

This package loads 8 specialist personas:

- **qta_test_designer_agent** — Designs new tests, classifies existing tests and builds the review pack.
- **qta_requirement_analyst_agent** — Reads a JIRA requirement and checks that it is testable.
- **qta_impact_analyst_agent** — Finds the modules and APIs a requirement touches, using the application code graph.
- **qta_context_curator_agent** — Retrieves similar requirements, existing tests and application facts.
- **qta_test_reviewer_agent** — Independent reviewer that scores a test pack against a rubric. Never edits tests.
- **qta_jira_publisher_agent** — Writes approved tests and notes to JIRA. The only agent allowed to write.
- **qta_script_engineer_agent** — Generates automation scripts in the framework style and opens the framework PR.
- **qta_automation_baseline_agent** — Finds the closest automated tests and reusable components in the framework.

## SDLC dashboard

After each phase completes, the dashboard at `docs/sdlc/qta-ws-testgen-automation-dashboard/index.html` updates with the phase's output. Open it in your browser to follow progress through a clickable stepper.


## Auto-sync to git

Each phase orchestrator commits and pushes to `main` after it finishes — see the recipe inside any `.claude/commands/qta-qe-testgen-automation-harness-<phase>.md` file. Rules:

- Target branch is always `main` — never `--force`, never `--no-verify`.
- On rebase conflict, the orchestrator aborts and surfaces the conflict to you.
- If the remote isn't reachable (offline / auth issue), the local commit is kept and you're told to push manually.

## Pre-flight check (run once after cloning)

```bash
bash scripts/check-git-setup.sh
```

Verifies five things before any phase runs:
1. You're inside a git repo
2. `origin` remote points at the workspace's git URL
3. You're on the `main` branch
4. Working tree is clean
5. `git push --dry-run origin main` works (credentials are configured)

Catch setup problems early instead of after burning agent time on a phase that will fail to push.


---

Generated by **Harness Builder** · Infosys Topaz Fabric.
