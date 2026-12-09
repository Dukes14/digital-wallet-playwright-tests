> **Persona:** Adopt `qta_target_framework_agent` — read `.github/agents/qta-target-framework-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_mapping_plan_task
description: Prepare the mapping plan for shared components and special constructs.
---

Phase: Plan
Persona (agent): qta_target_framework_agent

## Goal
Prepare the mapping plan for shared components and special constructs.

## Inputs
- 01_inventory.csv
- 03_target_framework.md

## Steps
1. Map each shared component and special construct to a destination approach
2. Flag items for manual review

## Outputs
- migration/04_mapping_plan.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
