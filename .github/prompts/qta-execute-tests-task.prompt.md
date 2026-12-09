> **Persona:** Adopt `qta_execution_agent` — read `.github/agents/qta-execution-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_execute_tests_task
description: Run the source test and the converted test.
---

Phase: Verify
Persona (agent): qta_execution_agent

## Goal
Run the source test and the converted test.

## Inputs
- Current item

## Steps
1. Run source first, then converted
2. Retry a failure once to detect flakiness
3. Write the two JSON results

## Outputs
- run_source.json
- run_target.json

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
