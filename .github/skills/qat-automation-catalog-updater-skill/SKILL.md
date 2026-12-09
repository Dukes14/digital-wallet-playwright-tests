---
name: qat_automation_catalog_updater
description: Add newly automated tests to the automated tests catalog (JIRA key, script path, steps summary) and mark automation status. Use in the Learn phase.
content_type: data_processing
category: automation
---
# Automation Catalog Updater

## Purpose
Keep the catalog current so the next run finds the right base.

## Inputs
- runs/<ID>/10_scripts_summary.md

## Steps
1. For every new or changed script add or update a catalog entry
2. Entry fields: jira_test_key, script_path, framework, page_objects, summary, last_updated
3. Write the entries to catalog/automated_tests_catalog_update.json
4. List the JIRA keys that should get the label automated

## Outputs
- catalog/automated_tests_catalog_update.json

## Rules
- Do not remove existing entries
