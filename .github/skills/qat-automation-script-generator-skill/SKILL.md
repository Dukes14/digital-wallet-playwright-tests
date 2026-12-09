---
name: qat_automation_script_generator
description: Generate automation scripts in the framework style for approved tests and tag them with the JIRA test key. Use after the automation base is decided.
content_type: workflow
category: automation
---
# Automation Script Generator

## Purpose
Produce reviewable scripts that reuse the existing framework components.

## Inputs
- runs/<ID>/09_automation_base.md
- runs/<ID>/08_publish_log.md
- automation_framework_guide knowledge via the code graph

## Steps
1. For AUTOMATE_NEW create a new script in the folder and naming used by the closest script
2. For EXTEND_EXISTING add or change steps in the existing script
3. Reuse page objects and helpers; add new page object methods only when missing
4. Tag each test with its JIRA key (annotation or tag style used in the framework)
5. Keep test data in the framework data files, not in code
6. Write runs/<ID>/10_scripts_summary.md listing files created or changed

## Outputs
- Script files in the framework repo working copy
- runs/<ID>/10_scripts_summary.md

## Rules
- Follow the existing lint and format rules
- No hard-coded waits
- No secrets in scripts
