# QE Test Case Writing Rules and Automation Candidate Criteria

## Writing Rules

- Use active voice and present tense.
- No pronouns without a preceding noun.
- No vague words: forbidden terms include "properly", "correctly", "etc.".
- One expected outcome per assertion - do not combine multiple assertions.
- Do not include real personal data; use synthetic test data only.
- Title must start with a verb and be specific (e.g., "Reject top-up above the daily limit").

## Automation Candidate Rule

**Yes** - automate when ALL of the following apply:
- The test is repeatable and deterministic.
- Stable locators or an API are available.
- Execution time is under 3 minutes.

**No** - do not automate when any of the following apply:
- The test requires manual judgement.
- The test requires physical devices.
- The test relies on one-off or non-reproducible data.

The Automation candidate field in the test case template must include Yes or No plus a reason.
