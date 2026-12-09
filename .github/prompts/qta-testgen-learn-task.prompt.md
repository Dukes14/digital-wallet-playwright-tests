> **Persona:** Adopt `qta_test_designer_agent` — read `.github/agents/qta-test-designer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_testgen_learn_task
description: Capture reviewer edits and update the catalog and notes.
---

Phase: Learn
Persona (agent): qta_test_designer_agent

## Goal
Capture reviewer edits and update the catalog and notes.

## Inputs
- 06_test_pack.csv (reviewer_decision)
- 10_scripts_summary.md

## Steps
1. Summarise accepted, edited and rejected counts
2. Use qat_automation_catalog_updater_skill to prepare the catalog update
3. List lessons to add to qat_qe_standards_rules

## Outputs
- runs/<ID>/12_lessons.md
- catalog/automated_tests_catalog_update.json

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
