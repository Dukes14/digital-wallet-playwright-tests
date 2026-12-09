> **Persona:** Adopt `qta_migration_engineer_agent` — read `.github/agents/qta-migration-engineer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_convert_next_test_task
description: Convert exactly one test: the next PENDING item.
---

Phase: Build
Persona (agent): qta_migration_engineer_agent

## Goal
Convert exactly one test: the next PENDING item.

## Inputs
- 02_queue.csv

## Steps
1. Use qta_test_conversion_playbook_skill
2. Write conversion.md
3. Mark the item CONVERTED_UNVERIFIED

## Outputs
- Converted test
- migration/tests/<test_id>/conversion.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
