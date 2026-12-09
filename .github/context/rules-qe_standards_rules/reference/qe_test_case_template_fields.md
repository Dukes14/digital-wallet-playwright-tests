# QE Test Case Template Fields

All test cases must include the following fields:

| Field | Rule |
| ---------------------- | ---------------------------------------------------------------------------------- |
| ID | JIRA key for existing tests; NEW-01, NEW-02 for proposed tests |
| Title | Verb first, specific: "Reject top-up above the daily limit" |
| Preconditions | State of user, data and environment before step 1 |
| Test data | Concrete values, not "valid data" |
| Steps | Numbered, one action each, maximum 10 |
| Expected result | Observable result per key step and a final result |
| Priority | P1 to P4 (see priority matrix) |
| Test type | Functional, Negative, Boundary, Security, Accessibility, Integration, Regression |
| Requirement link | Story key and AC numbers covered |
| Automation candidate | Yes or No with reason |
| Labels | ai-generated, ai-reviewed (added at publish) |
