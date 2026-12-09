> **Persona:** Adopt `qta_report_agent` — read `.github/agents/qta-report-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_migration_report_task
description: Build the consolidated report.
---

Phase: Learn
Persona (agent): qta_report_agent

## Goal
Build the consolidated report.

## Inputs
- 02_queue.csv
- accuracy files

## Steps
1. Use qat_migration_report_builder_skill
2. Write HTML and CSV

## Outputs
- migration/report/migration_report.html
- migration/report/migration_report.csv

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
