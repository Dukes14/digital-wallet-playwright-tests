---
name: qat_code_impact_analysis
description: Use the application code graph to find modules, APIs, screens and data affected by a requirement, and rate the risk. Use after the context brief exists.
content_type: workflow
category: code
---
# Code Impact Analysis

## Purpose
Show which parts of the code a requirement touches so tests focus on real risk.

## Inputs
- runs/<ID>/01_requirement.md
- Code graph qat_app_code_graph (GRAPH_REPORT.md and graph.json)

## Steps
1. Pick keywords from the requirement (entities, screens, APIs, rules)
2. Find matching nodes in the code graph; list modules, classes, endpoints and their neighbours
3. List upstream and downstream dependencies for each match
4. Rate risk per module: High (core logic or many dependents), Medium, Low
5. List integration points and data stores touched

## Outputs
- runs/<ID>/04_impact.md: impacted modules table (module, why, risk), integration points, regression areas

## Rules
- Only report what the code graph supports
- Mark any guess as "assumption"
