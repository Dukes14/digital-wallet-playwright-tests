> **Persona:** Adopt `qta_test_designer_agent` — read `.github/agents/qta-test-designer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_design_tests_task
description: Design NEW tests for every GAP and risk, and the revised text for every UPDATE.
---

Phase: Build
Persona (agent): qta_test_designer_agent

## Goal
Design NEW tests for every GAP and risk, and the revised text for every UPDATE.

## Inputs
- 05_classification.csv
- 04_impact.md

## Steps
1. Choose techniques with qta_test_design_techniques_skill
2. Write tests with the QE standards template
3. Ensure each AC has a positive and a negative test

## Outputs
- runs/<ID>/06_design_notes.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
