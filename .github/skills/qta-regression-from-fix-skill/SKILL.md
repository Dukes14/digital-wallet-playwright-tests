---
name: qta_regression_from_fix_skill
description: Generate regression tests from a defect fix and its neighbouring behaviour, and classify them against existing JIRA tests as NEW or UPDATE. Use in the Build phase.
content_type: workflow
category: testing
---
# Regression From Fix

## Purpose
Make sure the same defect cannot escape again.

## Inputs
- runs/<ID>/05_fix_analysis.md
- runs/<ID>/04_rca.md
- Existing tests from qat_jira_testcases_kb
- qat_qe_standards_rules

## Steps
1. Write a test that reproduces the original defect and expects the fixed behaviour
2. Write tests for boundaries and neighbours of the changed condition
3. Write a test for the root cause category (for example concurrency, validation)
4. Compare with existing tests: UPDATE an existing test if it covers the same flow with a wrong or weak expectation; otherwise NEW
5. Use the review pack columns from qta_review_pack_builder_skill
6. Mark tests that should be automated as ready-for-automation

## Outputs
- runs/<ID>/07_regression_tests.csv

## Rules
- Link every test to the defect key
- Follow qat_qe_standards_rules
