> **Persona:** Adopt `qta_jira_publisher_agent` — read `.github/agents/qta-jira-publisher-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_publish_to_jira_task
description: Insert NEW and update changed tests in JIRA after approval.
---

Phase: Publish
Persona (agent): qta_jira_publisher_agent

## Goal
Insert NEW and update changed tests in JIRA after approval.

## Inputs
- 06_test_pack.csv (approved)

## Steps
1. Use qat_jira_test_publisher_skill
2. Write the JIRA keys back to the pack
3. Log every action

## Outputs
- runs/<ID>/08_publish_log.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
