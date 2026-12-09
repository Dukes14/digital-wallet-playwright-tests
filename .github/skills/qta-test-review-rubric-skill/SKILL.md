---
name: qta_test_review_rubric_skill
description: Rubric used by the independent reviewer to score a test pack - AC coverage, duplicates, clarity, standards, risk focus. Use in the Verify phase.
content_type: domain_knowledge
category: testing
---
# Test Review Rubric

## Purpose
Give a consistent, explainable quality score before the human review.

## Inputs
- runs/<ID>/06_test_pack.csv
- runs/<ID>/01_requirement.md
- qat_qe_standards_rules

## Steps
1. Coverage (30): every AC has positive and negative tests
2. Correctness (25): steps and expected results match the AC and app facts
3. Clarity (15): atomic steps, no ambiguity, data given
4. Non-duplication (15): no duplicates of existing JIRA tests
5. Standards (15): template fields, priority, naming
6. Total 0-100; below 85 means send back to Build with a list of findings
7. List findings with severity (Blocker, Major, Minor)

## Outputs
- runs/<ID>/07_ai_review.md: score per dimension, findings, recommendation (PASS or REWORK)

## Rules
- The reviewer must not rewrite tests; it only reports
