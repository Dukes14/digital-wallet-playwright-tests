> **Persona:** Adopt `qta_migration_analyst_agent` — read `.github/agents/qta-migration-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_order_and_waves_task
description: Create the sequential migration queue in waves.
---

Phase: Define
Persona (agent): qta_migration_analyst_agent

## Goal
Create the sequential migration queue in waves.

## Inputs
- 01_inventory.csv

## Steps
1. Use qat_migration_wave_planner_skill with <WAVE_SIZE>
2. Write the queue with status PENDING

## Outputs
- migration/02_order.md
- migration/02_queue.csv

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
