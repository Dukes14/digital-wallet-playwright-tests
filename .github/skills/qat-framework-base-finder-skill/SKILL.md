---
name: qat_framework_base_finder
description: Find the closest already-automated tests, page objects, utilities and naming in the automation framework to use as the base for new scripts. Use before generating scripts.
content_type: workflow
category: automation
---
# Framework Base Finder

## Purpose
Make new scripts look and behave like the existing framework.

## Inputs
- Approved tests in runs/<ID>/06_test_pack.csv
- Code graph qat_automation_framework_graph
- qat_automated_tests_catalog_kb

## Steps
1. For each approved test search the catalog by title, steps and component
2. Pick the closest 2 automated tests; list their script paths
3. From the code graph list page objects, helpers, fixtures and test data files they use
4. Note naming, folder, tagging and assertion conventions
5. Mark each test as AUTOMATE_NEW, EXTEND_EXISTING or NOT_AUTOMATABLE with a reason

## Outputs
- runs/<ID>/09_automation_base.md: per test: decision, closest scripts, reusable components, conventions

## Rules
- Do not invent helper names that are not in the framework
