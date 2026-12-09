---
name: qat_jira_rca_publisher
description: After approval, write the RCA note, hot-spot label and links to the defect in JIRA and publish regression tests. Use only in the Publish phase.
content_type: tool_use
category: jira
---
# Jira Rca Publisher

## Purpose
Record the analysis in JIRA where the team works.

## Inputs
- Approved runs/<ID>/ files
- JIRA tool
- qat_jira_test_publisher rules

## Steps
1. Stop unless the review PR is merged
2. Add one comment to the defect: root cause summary, hot-spot component, fix summary, link list
3. Add labels hotspot and rca-done when applicable
4. Publish regression tests following the qat_jira_test_publisher steps and link them to the defect
5. Write runs/<ID>/10_publish_log.md

## Outputs
- runs/<ID>/10_publish_log.md

## Rules
- Idempotent: do not post the same comment twice
- Log every write
