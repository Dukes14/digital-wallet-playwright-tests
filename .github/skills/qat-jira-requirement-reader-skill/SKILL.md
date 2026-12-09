---
name: qat_jira_requirement_reader
description: Fetch a JIRA issue (story, epic, defect) with acceptance criteria, comments and links through the JIRA tool. Use when a task gives a JIRA ID. Do NOT use to create or edit issues.
content_type: tool_use
category: jira
---
# Jira Requirement Reader

## Purpose
Retrieve requirement data from JIRA and return it in one fixed structure.

## Inputs
- JIRA issue key such as <JIRA_PROJECT_KEY>-123
- Optional: epic key or JQL

## Steps
1. Call jira_get_issue with the key; if it fails, stop and report the error text
2. Call jira_get_links to list linked tests, bugs, sub-tasks and parent epic
3. Extract acceptance criteria from <JIRA_AC_FIELD>; if empty, look under an "Acceptance Criteria" heading in the description and say which source was used
4. Number each acceptance criterion as AC1, AC2, ...
5. Write the result to runs/<ID>/01_requirement.md using the layout below

## Outputs
- runs/<ID>/01_requirement.md: key, type, summary, status, priority, components, labels, description, ACs, linked issues, comments (latest 5), attachments list

## Rules
- Read only: never write to JIRA
- Never invent a field; write "not provided" instead
- Do not copy reporter or assignee emails
