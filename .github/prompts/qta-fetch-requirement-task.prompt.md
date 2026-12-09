> **Persona:** Adopt `qta_requirement_analyst_agent` — read `.github/agents/qta-requirement-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_fetch_requirement_task
description: Fetch the JIRA requirement.
---

Phase: Define
Persona (agent): qta_requirement_analyst_agent

## Goal
Fetch the JIRA requirement.

## Inputs
- Run input: JIRA ID from the GitHub issue

## Steps
1. Create runs/<ID>/
2. Use the qat_jira_requirement_reader_skill skill to fetch the requirement
3. Write 01_requirement.md

## Outputs
- runs/<ID>/01_requirement.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
