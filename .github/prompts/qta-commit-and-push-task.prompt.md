> **Persona:** Adopt `qta_migration_engineer_agent` — read `.github/agents/qta-migration-engineer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_commit_and_push_task
description: Commit and push the item after verification passes.
---

Phase: Build
Persona (agent): qta_migration_engineer_agent

## Goal
Commit and push the item after verification passes.

## Inputs
- accuracy.json band ACCEPT or approved REVIEW

## Steps
1. Use qat_git_commit_push_protocol_skill
2. Record the commit id in the queue
3. Set status MIGRATED

## Outputs
- Commit id

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
