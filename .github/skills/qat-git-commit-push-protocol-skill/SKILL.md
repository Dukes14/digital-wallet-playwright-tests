---
name: qat_git_commit_push_protocol
description: Commit and push exactly one migrated item per commit on the wave branch with a standard message. Use after each item passes verification.
content_type: tool_use
category: git
---
# Git Commit Push Protocol

## Purpose
Keep history clean and merges predictable.

## Inputs
- Git tool
- Wave branch name migration/wave-<N>

## Steps
1. Pull the latest of the wave branch before starting each item
2. Stage only the files of the current item
3. Commit message: migrate(<test_id>): <title> [accuracy <score>] [JIRA <key>]
4. Push the wave branch
5. Record the commit id in migration/02_queue.csv
6. If a push is rejected, pull with rebase once; on conflict stop and ask the user

## Outputs
- One commit per item; commit id recorded in the queue

## Rules
- Never force push
- Never commit to main directly
