---
name: qat_jira_test_publisher
description: Insert NEW tests and update changed tests in JIRA after the review pack is approved, link them to the story and write the JIRA keys back. Use only in the Publish phase.
content_type: tool_use
category: jira
---
# Jira Test Publisher

## Purpose
Safely write approved tests to JIRA without duplicates.

## Inputs
- runs/<ID>/06_test_pack.csv (approved, reviewer_decision filled)
- JIRA tool
- qat_jira_conventions_rules

## Steps
1. Stop if the pack is not merged or any row has reviewer_decision empty
2. For each ACCEPT or EDIT row of type NEW: search JIRA for the same title in the story links; if found, treat as UPDATE; else create a Test issue with fields from the pack
3. For each UPDATE row: update the existing issue; add a comment with before, after and reason
4. Link every test to the story with the link type from jira_conventions
5. Add labels ai-generated and ai-reviewed
6. Write the JIRA key back into the pack and into runs/<ID>/08_publish_log.md
7. Never delete a test; OBSOLETE only gets a comment and a label retire-proposed

## Outputs
- runs/<ID>/08_publish_log.md: row_id, action (CREATED/UPDATED/SKIPPED), JIRA key, link status

## Rules
- Idempotent: running twice must not create duplicates
- Log every write
- Rows with REJECT are skipped
