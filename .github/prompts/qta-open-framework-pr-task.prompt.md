> **Persona:** Adopt `qta_script_engineer_agent` — read `.github/agents/qta-script-engineer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_open_framework_pr_task
description: Commit to branch qe/<ID> and open a pull request in the framework repo.
---

Phase: Automate
Persona (agent): qta_script_engineer_agent

## Goal
Commit to branch qe/<ID> and open a pull request in the framework repo.

## Inputs
- 10_scripts_summary.md

## Steps
1. Use the Git tool: branch, commit, push, open PR
2. Put test keys and paths in the PR description

## Outputs
- Framework pull request link

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
