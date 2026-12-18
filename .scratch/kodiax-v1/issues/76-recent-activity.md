# 76: Show recent activity on the check

Spec: [Kodiax v1](../spec.md) (Checks on GitHub)
Type: task
Status: ready-for-agent
Blocked by: 29

## What to build

The check shows what Kodiax recently concluded and did on a pull request.

## Acceptance criteria

- [ ] The last 10 Decisions appear, newest first, with times
- [ ] Decisions from earlier commits are included
- [ ] Refreshing a last checked time adds nothing and publishes nothing
- [ ] Each entry is short and uses the same words as the blockers

## Blocked by

- 29: List every blocker, its fix and the waiting time

## Background

[T13](13-decision-history.md)
