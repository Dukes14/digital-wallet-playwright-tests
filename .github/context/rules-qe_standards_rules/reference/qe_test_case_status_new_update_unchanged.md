# QE Test Case Status: NEW, UPDATE, UNCHANGED, OBSOLETE

Each test case is classified as one of the following statuses:

- **NEW**: No existing test covers the acceptance criterion or identified risk. Assign ID as NEW-01, NEW-02, etc.
- **UPDATE**: An existing test is still valid but a step, test data, or expected result no longer matches the new requirement. Keep the same JIRA key; document before state, after state, and reason for the change.
- **UNCHANGED**: Existing test remains correct; reuse as-is without modification.
- **OBSOLETE**: Existing test is no longer valid. Propose retirement; a human makes the final decision.
- **Duplicate**: If similarity to an existing test is above 0.85, do not create a new test case.
