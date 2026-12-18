# 73: Required checks and labels, and the `in_stack` condition

Spec: [Kodiax v1](../spec.md) (Merge Rules)
Type: task
Status: ready-for-agent
Blocked by: 46, 50, 60, 72

## What to build

A rule can require a named check or label, forbid a label, and apply only to pull requests in a Stack.

## Acceptance criteria

- [ ] `require.checks`, `require.labels` and `require.no_labels` work
- [ ] A named check is treated like one GitHub requires, including the 10- and 60-minute limits and waiting in the Queue
- [ ] `in_stack` works in `if` and `unless`
- [ ] Each PR in a Stack is judged on its own facts, and an unmet rule stops it and those above

## Blocked by

- 46: Handle failed updates and checks that never start
- 50: 60-minute limit, pushes at the Front and outside merges
- 60: Land ready PRs from the bottom
- 72: Path conditions, exclusions and uncertainty

## Background

[T11](11-merge-and-label-rules.md)
