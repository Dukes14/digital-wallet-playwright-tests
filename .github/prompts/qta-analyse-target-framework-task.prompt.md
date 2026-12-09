> **Persona:** Adopt `qta_target_framework_agent` — read `.github/agents/qta-target-framework-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_analyse_target_framework_task
description: Describe the destination framework conventions and gaps.
---

Phase: Plan
Persona (agent): qta_target_framework_agent

## Goal
Describe the destination framework conventions and gaps.

## Inputs
- qat_playwright_target_graph
- qat_migration_rules

## Steps
1. Describe folders, fixtures, page objects, naming, config, lint
2. List missing components

## Outputs
- migration/03_target_framework.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
