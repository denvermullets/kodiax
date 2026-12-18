# 40: Handle conflicts, keeping `risk-0`

Spec: [Kodiax v1](../spec.md) (Parity)
Type: task
Status: ready-for-agent
Blocked by: 34

## What to build

The author of a conflicting pull request is told once, and the pull request stops asking to merge without losing its risk label.

## Acceptance criteria

- [ ] One comment per conflict, however many evaluations see it
- [ ] Every Automerge Label is removed except those also in `auto_approve_labels`
- [ ] With `require_automerge_label = false` or `notify_on_conflict = false`, there is no comment or label change, only the check
- [ ] Merging resumes after the fix if the PR is still requested
- [ ] A second, later conflict gets its own comment
- [ ] While GitHub has not yet worked out whether a PR conflicts, Kodiax waits

## Blocked by

- 34: Parity Case runner, with label, title and draft settings

## Background

[T07](07-parity-boundaries.md)
