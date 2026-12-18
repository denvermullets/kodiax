# 25: Merge one labelled PR, never twice

Spec: [Kodiax v1](../spec.md) (Acting and recovering, Queue)
Type: task
Status: ready-for-agent
Blocked by: 24

## What to build

An up-to-date pull request with the `automerge` label that GitHub considers ready is merged by Kodiax, against the in-memory GitHub.

## Acceptance criteria

- [ ] The merge is recorded before it is sent, and settled from GitHub's result
- [ ] A database constraint allows one unfinished merge per repo and target branch; a test tries two at once
- [ ] The PR is read again just before sending, and the merge names the expected head commit
- [ ] A PR is merged only if its target branch is protected and GitHub reports no outstanding requirement
- [ ] Any PR in a Native Stack is held until Stack support exists, because merging it would land the PRs below
- [ ] The merge and GitHub's response are stored as a Decision
- [ ] Kodiax never uses bypass rights and never turns on GitHub's auto-merge

## Blocked by

- 24: Turn a webhook into a stored Decision

## Background

[T14](14-runtime-architecture.md), [T18](18-failure-and-recovery.md)
