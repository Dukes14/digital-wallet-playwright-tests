---
name: qat_migration_wave_planner
description: Order shared components and tests into waves so dependencies are migrated first and each wave is small enough to review. Use after the inventory.
content_type: workflow
category: migration
---
# Migration Wave Planner

## Purpose
Create a safe, sequential migration order.

## Inputs
- migration/01_inventory.csv

## Steps
1. Build a dependency graph: base classes, utilities and page objects before tests
2. Group tests into waves of <WAVE_SIZE> by feature, lowest complexity first
3. Inside a wave order tests so that shared page objects are touched in sequence
4. Write the ordered queue with wave number and position
5. Mark tests with special constructs as manual-review candidates

## Outputs
- migration/02_order.md and migration/02_queue.csv: position, wave, item_type (shared or test), item, depends_on, status=PENDING

## Rules
- One queue, one item at a time; never plan parallel conversion
