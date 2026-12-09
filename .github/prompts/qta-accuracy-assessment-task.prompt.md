> **Persona:** Adopt `qta_conversion_accuracy_agent` — read `.github/agents/qta-conversion-accuracy-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_accuracy_assessment_task
description: Score the conversion.
---

Phase: Verify
Persona (agent): qta_conversion_accuracy_agent

## Goal
Score the conversion.

## Inputs
- Source and converted files
- run results

## Steps
1. Use qta_conversion_accuracy_scoring_skill
2. Write the score, band and gaps

## Outputs
- accuracy.json

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
