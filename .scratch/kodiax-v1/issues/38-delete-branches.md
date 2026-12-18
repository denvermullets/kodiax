# 38: Delete branches after merging

Spec: [Kodiax v1](../spec.md) (Parity)
Type: task
Status: ready-for-agent
Blocked by: 34

## What to build

With `delete_branch_on_merge`, a merged pull request's branch is removed.

## Acceptance criteria

- [ ] The branch is deleted only after the merge is confirmed
- [ ] Nothing is done when the repo already deletes branches itself
- [ ] A branch that another open PR uses as a base is kept
- [ ] Branches in forks are never touched
- [ ] A failed deletion is recorded and does not change the merge's outcome

## Blocked by

- 34: Parity Case runner, with label, title and draft settings

## Background

[T07](07-parity-boundaries.md), [T08](08-stack-merge-semantics.md)
