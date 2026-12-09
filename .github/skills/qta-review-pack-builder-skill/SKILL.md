---
name: qta_review_pack_builder_skill
description: Assemble NEW tests and proposed UPDATES into a review pack with colour-coded type, evidence and AC trace. Use at the end of the Build phase.
content_type: data_processing
category: testing
---
# Review Pack Builder

## Purpose
Give the human reviewer one clear file to review, edit and approve.

## Inputs
- runs/<ID>/05_classification.csv
- New and updated test designs

## Steps
1. Create one row per test using the columns in references/columns.md
2. Type is NEW, UPDATE or UNCHANGED
3. For UPDATE rows fill before and after and the reason
4. For every row fill AC trace, evidence (similar requirement, code module) and confidence (High, Medium, Low)
5. Sort: UPDATE first, then NEW, then UNCHANGED
6. Write the CSV and a readable markdown version; add a summary count at the top of the markdown
7. Open or update the pull request and describe the counts

## Outputs
- runs/<ID>/06_test_pack.csv
- runs/<ID>/06_test_pack.md

## Rules
- Test IDs for NEW tests are NEW-01, NEW-02, ...; they get JIRA keys only after publishing

## References
- references/columns.md
