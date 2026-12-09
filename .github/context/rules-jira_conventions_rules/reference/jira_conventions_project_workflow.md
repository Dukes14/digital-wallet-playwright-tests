# JIRA Conventions: Project Setup and Workflow

## Project Configuration
- **Base URL:** `<JIRA_BASE_URL>` (replace when JIRA is ready)
- **Project key:** `<JIRA_PROJECT_KEY>`
- **Issue types:** Epic, Story, Task, Bug, `<JIRA_TEST_ISSUE_TYPE>`

## Workflow Statuses (in order)
- Statuses flow sequentially: `-> -> -> ->` (placeholders to be replaced with actual status names)

## Link Types
- Story to Test: *(placeholder - fill in link type)*
- Defect to Test: *(placeholder - fill in link type)*
- Story to Defect: `<is blocked by | relates to>`

## Labels
Used to tag issues for lifecycle and automation tracking:
- `ai-generated`
- `ai-reviewed`
- `ready-for-automation`
- `automated`
- `retire-proposed`
- `hotspot`
- `rca-done`
