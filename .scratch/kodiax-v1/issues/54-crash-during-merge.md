# 54: Survive a crash or overlapping copies during a merge

Spec: [Kodiax v1](../spec.md) (Acting and recovering)
Type: task
Status: ready-for-agent
Blocked by: 53

## What to build

Stopping Kodiax at any moment, or running two copies during a deploy, never causes a double merge or a lost Queue order.

## Acceptance criteria

- [ ] Tests stop Kodiax before sending, after sending and before settling, then restart it
- [ ] After a restart, GitHub is asked what happened before anything else runs in that Queue
- [ ] The same holds for branch updates
- [ ] Two copies running at once send one merge
- [ ] Queue order, the Front and deadlines are unchanged after a restart

## Blocked by

- 53: Sweep for missed changes and outside merges

## Background

[T14](14-runtime-architecture.md), [T18](18-failure-and-recovery.md)
