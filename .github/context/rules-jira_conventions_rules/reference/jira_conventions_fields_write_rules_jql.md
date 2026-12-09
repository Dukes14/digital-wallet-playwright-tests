# JIRA Conventions: Custom Fields, Write Rules, and JQL Examples

## Custom Fields

| Meaning | JIRA field | Field id |
| ---------------------- | -------------------------------- | --------------------- |
| Acceptance criteria | <JIRA_AC_FIELD> | <customfield_XXXXX> |
| Test steps | <JIRA_TEST_STEPS_FIELD> | <customfield_XXXXX> |
| Test expected result | <JIRA_TEST_EXPECTED_FIELD> | <customfield_XXXXX> |
| Automation status | <JIRA_AUTOMATION_STATUS_FIELD> | <customfield_XXXXX> |
| Severity (bugs) | <JIRA_SEVERITY_FIELD> | <customfield_XXXXX> |
| Root cause (bugs) | <JIRA_ROOT_CAUSE_FIELD> | <customfield_XXXXX> |

All field IDs are placeholders (`<customfield_XXXXX>`) to be replaced with actual values.

## Write Rules
- Tests are created **only after** the review pack is merged.
- **Never delete issues.** To retire: add a comment and apply the label `retire-proposed`.
- Every update must add a comment stating: **before**, **after**, and **reason**.
- **Search before create** to avoid duplicates - check for same title linked to the same story.

## JQL Examples
- Single issue lookup:
  key = <JIRA_PROJECT_KEY>-123
- Tests linked to a specific story:
  project = <JIRA_PROJECT_KEY> AND issuetype = <JIRA_TEST_ISSUE_TYPE> AND issue in linkedIssues(<JIRA_PROJECT_KEY>-123)
- Closed bugs in a component, sorted by resolution date:
  project = <JIRA_PROJECT_KEY> AND issuetype = Bug AND status = Closed AND component = "Payments" ORDER BY resolved DESC
