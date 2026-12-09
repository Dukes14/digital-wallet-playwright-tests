> **Persona:** Adopt `qta_script_engineer_agent` — read `.github/agents/qta-script-engineer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_generate_scripts_task
description: Generate scripts in the framework style, tagged with JIRA keys.
---

Phase: Automate
Persona (agent): qta_script_engineer_agent

## Goal
Generate scripts in the framework style, tagged with JIRA keys.

## Inputs
- 09_automation_base.md

## Steps
1. Use qat_automation_script_generator_skill
2. Write scripts in the framework working copy
3. Write 10_scripts_summary.md

## Outputs
- Scripts
- runs/<ID>/10_scripts_summary.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
