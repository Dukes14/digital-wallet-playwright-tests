# QE Test Coverage Rules

Mandatory coverage requirements for test suites:

- Every acceptance criterion (AC) must have at least one positive test and one negative test.
- For numeric and length limits: test min, min+1, max-1, max, and max+1 (boundary values).
- Add role and permission checks wherever roles are mentioned in requirements.
- Add error message and audit trail checks for all failure scenarios.
- Add an idempotency or duplicate-submission check for any transaction.
- Add one integration test per external integration touched.
- High-risk modules identified in the impact analysis require extra regression tests.
