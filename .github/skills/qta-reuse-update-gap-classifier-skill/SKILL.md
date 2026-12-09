---
name: qta_reuse_update_gap_classifier_skill
description: Compare the new requirement with existing JIRA tests and mark each as REUSE, UPDATE or GAP, with the exact reason for updates. Use after context and impact are ready.
content_type: workflow
category: testing
---
# Reuse Update Gap Classifier

## Purpose
Avoid duplicates and surface existing tests that the new requirement changes.

## Inputs
- runs/<ID>/01_requirement.md
- runs/<ID>/03_context_brief.md
- Existing tests from qat_jira_testcases_kb or JIRA

## Steps
1. List every existing test linked to this story or similar to its ACs
2. For each, compare title, steps, data and expected result with the new ACs
3. REUSE: still valid with no change
4. UPDATE: the test is valid but a step, data or expected result no longer matches; write the change as before and after, with the AC that caused it
5. OBSOLETE: no longer valid; recommend retire (needs human decision)
6. GAP: an AC or risk has no test; these become NEW tests
7. Write one row per test with the reason

## Outputs
- runs/<ID>/05_classification.csv: test_key, status (REUSE/UPDATE/OBSOLETE/GAP), ac, reason, before, after

## Rules
- Never edit the existing test text silently: always show before and after
- Similarity above 0.85 means duplicate
