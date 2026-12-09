> **Persona:** Adopt `qta_migration_engineer_agent` — read `.github/agents/qta-migration-engineer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_migrate_shared_components_task
description: Migrate base classes, page objects and helpers in queue order.
---

Phase: Build
Persona (agent): qta_migration_engineer_agent

## Goal
Migrate base classes, page objects and helpers in queue order.

## Inputs
- 02_queue.csv
- 04_mapping_plan.md

## Steps
1. Process shared items one at a time
2. Use qat_git_commit_push_protocol_skill: one commit per item

## Outputs
- Converted shared files
- Queue updated

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
