> **Persona:** Adopt `qta_impact_analyst_agent` — read `.github/agents/qta-impact-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_impact_analysis_task
description: Find impacted modules and rate the risk.
---

Phase: Plan
Persona (agent): qta_impact_analyst_agent

## Goal
Find impacted modules and rate the risk.

## Inputs
- 01_requirement.md
- 03_context_brief.md

## Steps
1. Use qat_code_impact_analysis_skill on qat_app_code_graph
2. Write the impact table

## Outputs
- runs/<ID>/04_impact.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
