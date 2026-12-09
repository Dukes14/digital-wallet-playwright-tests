---
name: qta_test_conversion_playbook_skill
description: Convert one Selenium test and its page objects to Playwright following the mapping rules and the destination framework style. Use for each queue item.
content_type: workflow
category: migration
---
# Test Conversion Playbook

## Purpose
Produce an idiomatic Playwright test, not a line-by-line translation.

## Inputs
- Next PENDING item in migration/02_queue.csv
- qat_migration_rules (mapping)
- Code graph qat_playwright_target_graph

## Steps
1. Read the source item and the page objects it uses
2. Look for an existing equivalent page object in the destination; reuse it
3. Convert locators, actions, waits and assertions using the mapping rules; replace explicit waits with auto-waiting and web-first assertions
4. Keep the same test intent, data and assertions; do not drop assertions
5. Place files in the destination folders and naming used by the target framework
6. Add a header comment: source path, source test id, JIRA key, conversion date
7. Write migration/tests/<test_id>/conversion.md: constructs converted, assumptions, manual items

## Outputs
- Converted files in the destination working copy
- migration/tests/<test_id>/conversion.md

## Rules
- Never delete source files
- Mark anything unsure as TODO-MANUAL with a reason
