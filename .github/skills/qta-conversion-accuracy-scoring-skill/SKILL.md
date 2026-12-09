---
name: qta_conversion_accuracy_scoring_skill
description: Score how faithfully a converted test reproduces the source test - steps, assertions, locators, data and run result. Use after both tests are executed.
content_type: domain_knowledge
category: migration
---
# Conversion Accuracy Scoring

## Purpose
Give an objective accuracy score and a list of gaps for each conversion.

## Inputs
- Source and converted files
- migration/tests/<test_id>/run_source.json and run_target.json

## Steps
1. Steps (30): every user action in the source exists in the target in the same order
2. Assertions (30): every verification in the source has an equal or stronger one in the target
3. Locators (15): same elements targeted; prefer role, label, test id over XPath
4. Test data (10): same inputs and data sources
5. Run result (15): both pass; if the source fails, compare failure reason
6. Total 0-100; bands: 90+ ACCEPT, 70-89 REVIEW, below 70 MANUAL
7. List every gap with the dimension and the line reference

## Outputs
- migration/tests/<test_id>/accuracy.json: scores per dimension, total, band, gaps

## Rules
- Do not give credit for steps you could not match
- Explain each deduction

## References
- references/scoring.md
