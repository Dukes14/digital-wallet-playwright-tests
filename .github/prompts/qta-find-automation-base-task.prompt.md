> **Persona:** Adopt `qta_automation_baseline_agent` — read `.github/agents/qta-automation-baseline-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_find_automation_base_task
description: Find the closest automated tests and reusable components.
---

Phase: Automate
Persona (agent): qta_automation_baseline_agent

## Goal
Find the closest automated tests and reusable components.

## Inputs
- 08_publish_log.md

## Steps
1. Use qat_framework_base_finder_skill
2. Decide AUTOMATE_NEW, EXTEND_EXISTING or NOT_AUTOMATABLE

## Outputs
- runs/<ID>/09_automation_base.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
