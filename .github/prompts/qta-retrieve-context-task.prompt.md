> **Persona:** Adopt `qta_context_curator_agent` — read `.github/agents/qta-context-curator-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_retrieve_context_task
description: Retrieve similar requirements, tests and application facts.
---

Phase: Plan
Persona (agent): qta_context_curator_agent

## Goal
Retrieve similar requirements, tests and application facts.

## Inputs
- 01_requirement.md
- 02_gaps.md

## Steps
1. Use qat_context_retrieval_playbook_skill with the knowledge bases and wiki
2. Write the brief with sources

## Outputs
- runs/<ID>/03_context_brief.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
