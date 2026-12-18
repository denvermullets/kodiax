# 36: Merge methods and method labels

Spec: [Kodiax v1](../spec.md) (Parity)
Type: task
Status: ready-for-agent
Blocked by: 34

## What to build

A pull request merges with the configured method, or the one chosen by a label on it.

## Acceptance criteria

- [ ] With none set, the first of merge, squash and rebase that the repo allows is used, checked again at merge time
- [ ] Method labels override the config, with any spacing and either quote style
- [ ] Labels that disagree, or a method the repo disallows, make the PR wait with an explanation
- [ ] `rebase_fast_forward` is recognised and reported as not available yet; a later ticket settles it
- [ ] Each method has been used for a real merge in the sandbox

## Blocked by

- 34: Parity Case runner, with label, title and draft settings

## Background

[T07](07-parity-boundaries.md)
