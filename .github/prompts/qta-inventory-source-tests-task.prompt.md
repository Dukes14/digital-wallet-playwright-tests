> **Persona:** Adopt `qta_migration_analyst_agent` — read `.github/agents/qta-migration-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_inventory_source_tests_task
description: Inventory tests, shared code and special constructs in the Selenium source.
---

Phase: Define
Persona (agent): qta_migration_analyst_agent

## Goal
Inventory tests, shared code and special constructs in the Selenium source.

## Inputs
- qat_selenium_source_graph

## Steps
1. Use qta_selenium_inventory_scanner_skill
2. Write the inventory CSV

## Outputs
- migration/01_inventory.csv

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
