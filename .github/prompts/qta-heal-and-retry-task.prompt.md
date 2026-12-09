> **Persona:** Adopt `qta_migration_engineer_agent` — read `.github/agents/qta-migration-engineer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_heal_and_retry_task
description: Heal locator, wait or data problems and re-verify (maximum 3 attempts per item).
---

Phase: Verify
Persona (agent): qta_migration_engineer_agent

## Goal
Heal locator, wait or data problems and re-verify (maximum 3 attempts per item).

## Inputs
- accuracy.json
- run_target.json

## Steps
1. If band is ACCEPT, do nothing
2. Otherwise fix the cause, re-run execute_tests and accuracy_assessment
3. After 3 attempts mark the item MANUAL_REVIEW with reasons

## Outputs
- Updated files
- Queue status

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
