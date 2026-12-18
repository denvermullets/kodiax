# 55: Settle server errors and unknown merge results

Spec: [Kodiax v1](../spec.md) (Acting and recovering, Gaps filled by this spec)
Type: task
Status: ready-for-agent
Blocked by: 41, 54

## What to build

When GitHub does not say whether a merge happened, Kodiax finds out or asks a person. It never guesses.

## Acceptance criteria

- [ ] A merge with an unknown result is never sent again
- [ ] After a server error, Kodiax checks whether the PR merged; merged or failed settles at once
- [ ] `pending` keeps the Queue blocked, and the check says so
- [ ] With no record on GitHub and the PR still open after 10 minutes of GitHub being readable, Kodiax adds `kodiax:disabled`, comments once and releases the Queue
- [ ] Removing the label gives the PR a fresh start

## Blocked by

- 41: Respect Disabled Labels
- 54: Survive a crash or overlapping copies during a merge

## Background

[T07](07-parity-boundaries.md), [T18](18-failure-and-recovery.md)
