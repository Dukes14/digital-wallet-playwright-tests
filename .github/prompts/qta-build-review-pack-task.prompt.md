> **Persona:** Adopt `qta_test_designer_agent` — read `.github/agents/qta-test-designer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_build_review_pack_task
description: Build the review pack and open the pull request for human review.
---

Phase: Build
Persona (agent): qta_test_designer_agent

## Goal
Build the review pack and open the pull request for human review.

## Inputs
- 05_classification.csv
- 06_design_notes.md

## Steps
1. Use qta_review_pack_builder_skill
2. Write 06_test_pack.csv and 06_test_pack.md
3. Open or update the pull request with counts: NEW, UPDATE, UNCHANGED

## Outputs
- runs/<ID>/06_test_pack.csv
- runs/<ID>/06_test_pack.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
