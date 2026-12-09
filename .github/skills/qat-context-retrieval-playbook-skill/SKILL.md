---
name: qat_context_retrieval_playbook
description: Retrieve similar past requirements, existing linked tests and application facts for a new requirement. Use before designing tests.
content_type: workflow
category: retrieval
---
# Context Retrieval Playbook

## Purpose
Give the designer the full picture: what was asked before, what tests exist, what the app does.

## Inputs
- runs/<ID>/01_requirement.md
- Knowledge bases qat_jira_requirements_kb and qat_jira_testcases_kb; wiki qat_app_context_wiki

## Steps
1. Build 3 search queries from the summary, the ACs and the components
2. Retrieve top 8 similar past requirements; keep those above similarity 0.6 and show the key and the score
3. Retrieve existing tests linked to this story and tests with similar titles or steps
4. Retrieve application facts from the wiki: business rules, limits, roles, integrations
5. Write a context brief with sections: Similar requirements, Existing tests, App facts, Open questions

## Outputs
- runs/<ID>/03_context_brief.md

## Rules
- Cite the source key or wiki page for every fact
- If nothing similar is found, say so; do not stretch matches
