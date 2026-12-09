---
name: qta_test_design_techniques_skill
description: Reference of test design techniques and when to use each - equivalence partitioning, boundary values, decision tables, state transitions, pairwise, error guessing, security and accessibility checks.
content_type: domain_knowledge
category: testing
---
# Test Design Techniques

## Purpose
Choose the right technique for each requirement element.

## Inputs
- Acceptance criteria
- Risk ratings

## Steps
1. Numeric or length limits: boundary values (min, min+1, max-1, max, max+1)
2. Input groups: equivalence partitions (valid and invalid)
3. Rules with several conditions: decision table
4. Status or lifecycle: state transition tests
5. Many parameters: pairwise combinations
6. Always add: negative, permission, error message, audit and idempotency checks where relevant
7. Security: injection, authorisation bypass, sensitive data exposure for inputs and APIs

## Outputs
- Technique choice recorded per AC in the design table

## Rules
- Every AC gets at least one positive and one negative test
