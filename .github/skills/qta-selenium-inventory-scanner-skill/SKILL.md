---
name: qta_selenium_inventory_scanner_skill
description: Scan a Selenium framework and list every test, base class, page object, utility and data file with their dependencies. Use at the start of a migration.
content_type: workflow
category: migration
---
# Selenium Inventory Scanner

## Purpose
Know exactly what needs to be migrated and in which order.

## Inputs
- Code graph qat_selenium_source_graph

## Steps
1. List test classes and methods with annotations (TestNG, JUnit, Cucumber features)
2. List base classes, page objects, helpers, listeners, config and data files
3. For each test list the page objects and helpers it uses
4. Detect constructs that need special handling: frames, alerts, multiple windows, file upload, JavaScript execution, waits, remote drivers
5. Write the inventory CSV

## Outputs
- migration/01_inventory.csv: test_id, class, method, tags, jira_key, page_objects, helpers, data_files, special_constructs, est_complexity (S/M/L)

## Rules
- Read only; do not change the source repo
