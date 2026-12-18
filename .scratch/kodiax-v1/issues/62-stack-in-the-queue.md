# 62: Keep a Stack's place in the Queue, including partial failure

Spec: [Kodiax v1](../spec.md) (Queue)
Type: task
Status: ready-for-agent
Blocked by: 50, 61

## What to build

A Stack shares the Queue fairly with single pull requests, and takes one place.

## Acceptance criteria

- [ ] A Stack's Queue Entry covers the PRs that would land next
- [ ] The set of PRs is fixed at the Front and survives a restart
- [ ] The Stack keeps the Front until every PR that was ready on arrival has landed
- [ ] PRs that become ready later form a new entry
- [ ] If one fails, those below land and the rest drop out
- [ ] The time limit and pushes work as for single PRs

## Blocked by

- 50: 60-minute limit, pushes at the Front and outside merges
- 61: Update a Stack from the bottom up

## Background

[T09](09-queue-model.md)
