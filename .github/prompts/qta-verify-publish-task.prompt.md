> **Persona:** Adopt `qta_jira_publisher_agent` — read `.github/agents/qta-jira-publisher-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_verify_publish_task
description: Re-read the story links in JIRA and confirm counts match the log.
---

Phase: Publish
Persona (agent): qta_jira_publisher_agent

## Goal
Re-read the story links in JIRA and confirm counts match the log.

## Inputs
- 08_publish_log.md

## Steps
1. Fetch linked tests of the story
2. Compare counts and titles with the log
3. Report mismatches

## Outputs
- runs/<ID>/08_publish_check.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
