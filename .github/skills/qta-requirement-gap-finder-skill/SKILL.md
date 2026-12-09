---
name: qta_requirement_gap_finder_skill
description: Find missing, vague or conflicting acceptance criteria in a requirement and list questions for the business owner. Use after the requirement is fetched.
content_type: workflow
category: jira
---
# Requirement Gap Finder

## Purpose
Make sure the requirement is testable before any test is designed.

## Inputs
- runs/<ID>/01_requirement.md
- Rules from qat_qe_standards_rules

## Steps
1. Check every AC: measurable, atomic, has an expected result, has a negative path
2. List gaps with the AC number, the problem and a proposed question
3. Check for conflicts with other ACs and with the application context
4. Score testability 0-100 (100 = every AC clear)
5. If score is below 70, post an [auto-pilot] question with the top 5 questions and wait for the answer; otherwise continue

## Outputs
- runs/<ID>/02_gaps.md: testability score, gap table (AC, issue, question), answers received

## Rules
- Never assume an answer to a business question
- Record the answers verbatim
