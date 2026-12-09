> **Persona:** Adopt `qta_script_engineer_agent` — read `.github/agents/qta-script-engineer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_smoke_run_task
description: Run the new scripts once and report the result.
---

Phase: Automate
Persona (agent): qta_script_engineer_agent

## Goal
Run the new scripts once and report the result.

## Inputs
- Scripts

## Steps
1. Use the Test runner tool for the new tests only
2. Report pass or fail, errors and trace paths in the PR

## Outputs
- runs/<ID>/11_smoke_run.json

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
