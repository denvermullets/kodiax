# 41: Respect Disabled Labels

Spec: [Kodiax v1](../spec.md) (Parity)
Type: task
Status: ready-for-agent
Blocked by: 34

## What to build

A person can stop Kodiax acting on a pull request with a label, and start it again by removing the label.

## Acceptance criteria

- [ ] `kodiax:disabled` and `kodiak:disabled` both stop merging, updating and approving
- [ ] The check says the PR is disabled and how to undo it
- [ ] No merge label or setting overrides it
- [ ] Removing the label causes a completely fresh evaluation, with no state left from before

## Blocked by

- 34: Parity Case runner, with label, title and draft settings

## Background

[T07](07-parity-boundaries.md)
