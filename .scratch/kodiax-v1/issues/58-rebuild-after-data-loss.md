# 58: Rebuild Queues after losing the database

Spec: [Kodiax v1](../spec.md) (Acting and recovering)
Type: task
Status: ready-for-agent
Blocked by: 53

## What to build

Starting Kodiax with an empty database brings the open pull requests and Queues back without anyone relabelling.

## Acceptance criteria

- [ ] Open PRs and Queues are rebuilt from GitHub, ordered by label time, then PR number
- [ ] Where `require_automerge_label = false`, all open PRs are considered
- [ ] A merge still running on GitHub when the database was lost does not lead to a second one
- [ ] Conflict comments are not repeated if one for the same conflict is already there
- [ ] What is lost is written down for operators: Decision history, Promotion memory and exact eligible times

## Blocked by

- 53: Sweep for missed changes and outside merges

## Background

[T18](18-failure-and-recovery.md)
