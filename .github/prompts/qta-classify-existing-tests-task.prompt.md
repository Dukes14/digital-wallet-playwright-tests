> **Persona:** Adopt `qta_test_designer_agent` — read `.github/agents/qta-test-designer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_classify_existing_tests_task
description: Classify related existing tests as REUSE, UPDATE, OBSOLETE or GAP.
---

Phase: Plan
Persona (agent): qta_test_designer_agent

## Goal
Classify related existing tests as REUSE, UPDATE, OBSOLETE or GAP.

## Inputs
- 01_requirement.md
- 03_context_brief.md
- 04_impact.md

## Steps
1. Use qta_reuse_update_gap_classifier_skill
2. Show before, after and reason for every UPDATE

## Outputs
- runs/<ID>/05_classification.csv

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
