> **Persona:** Adopt `qta_requirement_analyst_agent` — read `.github/agents/qta-requirement-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_clarify_gaps_task
description: Find gaps and ask the business owner when testability is below 70.
---

Phase: Define
Persona (agent): qta_requirement_analyst_agent

## Goal
Find gaps and ask the business owner when testability is below 70.

## Inputs
- 01_requirement.md

## Steps
1. Use qta_requirement_gap_finder_skill
2. Score testability
3. If below 70 post an [auto-pilot] question with the top 5 questions and stop
4. Record the answers in 02_gaps.md

## Outputs
- runs/<ID>/02_gaps.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
