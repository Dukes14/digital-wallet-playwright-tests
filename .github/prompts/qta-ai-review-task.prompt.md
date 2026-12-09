> **Persona:** Adopt `qta_test_reviewer_agent` — read `.github/agents/qta-test-reviewer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_ai_review_task
description: Score the pack with the rubric before the human review.
---

Phase: Verify
Persona (agent): qta_test_reviewer_agent

## Goal
Score the pack with the rubric before the human review.

## Inputs
- 06_test_pack.csv
- 01_requirement.md

## Steps
1. Use qta_test_review_rubric_skill
2. If score is below 85 write the findings and recommend REWORK (loop-back to Build)
3. Add the score to the pull request description

## Outputs
- runs/<ID>/07_ai_review.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
