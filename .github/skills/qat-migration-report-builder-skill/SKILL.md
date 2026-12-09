---
name: qat_migration_report_builder
description: Build the consolidated migration report with per-test status, accuracy, issues, run results and commits. Use in the Learn phase.
content_type: data_processing
category: migration
---
# Migration Report Builder

## Purpose
Give leaders and reviewers one report of what was migrated and how well.

## Inputs
- migration/02_queue.csv
- migration/tests/*/accuracy.json
- run results

## Steps
1. Summary: items total, migrated, passed, failed, manual, average accuracy, accuracy distribution by band
2. Per-test table: test id, JIRA key, status, accuracy, band, run source, run target, gaps, commit id
3. Failure reasons grouped by category (locator, wait, data, environment, logic)
4. List manual-review items with reasons
5. Write migration/report/migration_report.html and migration/report/migration_report.csv (opens in Excel)

## Outputs
- migration/report/migration_report.html
- migration/report/migration_report.csv

## Rules
- Numbers must match the queue and accuracy files exactly
