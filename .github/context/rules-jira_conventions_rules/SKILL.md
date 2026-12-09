---
name: jira_conventions_rules
description: >
  Covers JIRA project configuration, workflow statuses, issue linking, labels,
  custom fields, write rules, and JQL query patterns used across the project.
  Trigger when creating, updating, or querying JIRA issues, configuring fields,
  applying labels, or writing automation scripts that interact with JIRA.
  Do NOT trigger for general agile planning discussions that have no direct
  JIRA implementation requirement, or for tooling unrelated to JIRA.
---

# JIRA Conventions and Rules

## Overview

This skill governs how JIRA is used throughout the project, from initial project
setup to day-to-day issue management and query writing. It defines the canonical
project key, base URL, supported issue types, and the sequential workflow
statuses that every issue must follow. It specifies how issues are linked to one
another (stories, tests, defects) and which labels must be applied at each stage
of the issue lifecycle to support automation and tracking. Custom fields for
acceptance criteria, test steps, expected results, automation status, severity,
and root cause are all named and mapped to placeholder field IDs that must be
replaced before use. Write rules enforce ordering constraints — for example,
test issues may only be created after specific upstream gates are met. JQL
examples provide ready-made queries for common reporting and automation
scenarios. Consult this skill any time you are authoring or modifying a JIRA
issue, building a JQL filter, or configuring a JIRA project resource.

## Topics Covered

- **Project configuration**
  - Base URL and project key placeholders
  - Supported issue types: Epic, Story, Task, Bug, and a configurable test type

- **Workflow statuses**
  - Ordered sequence of statuses from creation to closure
  - Rules for valid status transitions

- **Issue linking**
  - Story → Test link type
  - Defect → Test link type
  - Story → Defect link type (blocked-by / relates-to)

- **Labels**
  - Lifecycle labels: `ai-generated`, `ai-reviewed`, `ready-for-automation`, `automated`
  - Governance labels: `retire-proposed`, `hotspot`, `rca-done`
  - When and by whom each label is applied

- **Custom fields**
  - Acceptance criteria field
  - Test steps field
  - Test expected result field
  - Automation status field
  - Severity field (bugs)
  - Root cause field (bugs)
  - Placeholder field IDs (`<customfield_XXXXX>`) and replacement instructions

- **Write rules**
  - Ordering constraints for issue creation (e.g., tests only after review pack merge)
  - Field population requirements per issue type
  - Conditions that block status advancement

- **JQL examples**
  - Queries for lifecycle reporting
  - Queries supporting automation pipeline checks
  - Queries for hotspot and RCA tracking

## Reference Files

- `reference/jira_conventions_project_workflow.md` — **Defines project setup, ordered workflow statuses, issue link types, and lifecycle labels** — Read when: configuring a new JIRA project, managing issue links, or applying/interpreting labels.

- `reference/jira_conventions_fields_write_rules_jql.md` — **Defines all custom fields with their placeholder IDs, write rules for issue creation and field population, and example JQL queries** — Read when: populating custom fields on any issue type, enforcing creation ordering, or building JQL filters for reporting or automation.