# 53: Sweep for missed changes and outside merges

Spec: [Kodiax v1](../spec.md) (Noticing changes, Decisions)
Type: task
Status: ready-for-agent
Blocked by: 44, 51

## What to build

Nothing stays stuck because a webhook was lost, and history has no unexplained gaps.

## Acceptance criteria

- [ ] On startup and every 15 minutes, all open PRs are compared with Postgres, and those that differ are evaluated
- [ ] Each Front is checked every minute
- [ ] A missed label, push, conflict or config change is found
- [ ] A merge or closure outside Kodiax gets a final Decision naming who did it, as far as GitHub reports it, and leaves the Queue
- [ ] A sweep that finds no changes publishes nothing
- [ ] Two sweeps cannot run over each other

## Blocked by

- 44: Queue PRs by eligible time, on strict and other trunks
- 51: React to all PR, review and check events, combining bursts

## Background

[T13](13-decision-history.md), [T14](14-runtime-architecture.md)
