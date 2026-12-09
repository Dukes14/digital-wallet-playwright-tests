---
name: qe_standards_rules
description: >
  Covers QE test case authoring standards for AI agent systems, including
  required template fields, priority assignment, coverage requirements, test
  case lifecycle statuses, and writing/automation rules. Trigger when creating,
  reviewing, updating, or auditing test cases, test suites, or QA documentation.
  Do NOT trigger for general software architecture, CI/CD pipeline setup, or
  non-testing engineering tasks.
---

# QE Standards and Rules

## Overview

This skill governs how test cases are authored, classified, prioritised, and maintained within the QE practice. It provides a consistent framework covering every stage of a test case's lifecycle, from initial drafting through to retirement. The rules span structural requirements (required fields and formatting), risk-based priority assignment, mandatory coverage obligations for acceptance criteria and boundary values, and clear status classifications that control whether a test is new, updated, reused, or retired. Writing standards enforce precision and neutrality in language, while automation criteria define an objective threshold for deciding whether a test should be automated. Together, these documents form the single source of truth for any agent or practitioner producing or reviewing QE artefacts. Adherence to all five reference documents is required unless explicitly overridden by a project-level exception.

## Topics Covered

- **Test case structure**
  - Mandatory fields and their formatting rules
  - ID conventions for existing vs. proposed tests
  - Title, preconditions, test data, steps, and expected result standards
  - Priority, test type, requirement link, and automation flag fields

- **Priority assignment**
  - P1–P4 matrix based on impact and likelihood dimensions
  - Impact categories: money/security/legal/data-loss, core feature, cosmetic
  - Likelihood categories: high, medium, low
  - Decision rules for each priority level

- **Coverage obligations**
  - Positive and negative test per acceptance criterion
  - Boundary value set (min, min+1, max-1, max, max+1) for numeric/length limits
  - Role and permission checks when roles appear in requirements
  - Error message and audit trail checks for failure scenarios
  - Idempotency/duplicate-submission checks for transactions
  - Integration test per external integration
  - Extra regression tests for high-risk modules

- **Test case lifecycle status**
  - NEW: net-new coverage, ID format NEW-01, NEW-02, …
  - UPDATE: existing JIRA key retained, before/after/reason documented
  - UNCHANGED: reused without modification
  - OBSOLETE: proposed for retirement, human approval required
  - Duplicate threshold: similarity ≥ 0.85 blocks creation

- **Writing standards**
  - Voice, tense, and pronoun rules
  - Forbidden vague terms
  - Single-assertion constraint per expected outcome
  - Synthetic test data requirement

- **Automation candidate criteria**
  - Three conditions that must ALL be met to automate
  - Disqualifying conditions that block automation regardless of other factors

## Reference Files

- `reference/qe_test_case_template_fields.md` — **Defines every required field a test case must contain and the formatting rule for each** — Read when: drafting or reviewing the structure of any test case.

- `reference/qe_priority_matrix.md` — **Maps impact and likelihood combinations to P1–P4 priority levels** — Read when: assigning or validating the priority field on a test case.

- `reference/qe_coverage_rules.md` — **Lists mandatory coverage requirements that every test suite must satisfy** — Read when: assessing whether a suite adequately covers an acceptance criterion or risk area.

- `reference/qe_test_case_status_new_update_unchanged.md` — **Defines the NEW, UPDATE, UNCHANGED, OBSOLETE, and Duplicate status classifications and their rules** — Read when: deciding whether to create, modify, reuse, or retire an existing test case.

- `reference/qe_writing_rules_and_automation_criteria.md` — **Specifies language and style rules for writing test cases and the objective criteria for automation candidacy** — Read when: writing test case prose or populating the automation flag field.