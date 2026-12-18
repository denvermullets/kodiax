# 44: Queue PRs by eligible time, on strict and other trunks

Spec: [Kodiax v1](../spec.md) (Queue, Gaps filled by this spec)
Type: task
Status: ready-for-agent
Blocked by: 35

## What to build

Ready pull requests for the same target branch merge in a fair, visible order.

## Acceptance criteria

- [ ] Each repo and target branch has its own Queue
- [ ] A PR joins once requested, with only running required checks or a branch update left
- [ ] Order is by stored eligible time, then label time, then PR number; it survives a restart
- [ ] On a strict trunk the Front holds the others; elsewhere each PR lands when ready
- [ ] An entry that drops out rejoins at the back with a new eligible time
- [ ] A merge GitHub refuses for an unforeseen reason drops the entry, which does not rejoin until the PR or the trunk's rules change
- [ ] The check shows the position and what is ahead

## Blocked by

- 35: Protections, rulesets, review and check settings

## Background

[T09](09-queue-model.md)
