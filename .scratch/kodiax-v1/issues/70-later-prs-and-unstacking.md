# 70: Add later PRs, and respect an unstack

Spec: [Kodiax v1](../spec.md) (Inferred Stacks)
Type: task
Status: ready-for-agent
Blocked by: 53, 69

## What to build

A labelled Stack keeps growing with the work, while a deliberate unstack is left alone.

## Acceptance criteria

- [ ] An unlinked PR on top of a Native Stack with a Whole-Stack Label is added to it, with the same refusals
- [ ] If it cannot be added, the whole Stack waits and says why
- [ ] Without the label, the new PR's check only says it is not linked
- [ ] If a person unstacks the PRs while the label is on, Kodiax waits; the sweep notices, as GitHub sends no event
- [ ] A newer label event allows one new Promotion, and a failed one that created no Stack does not count
- [ ] Kodiax never unstacks, even when the label is removed
- [ ] Adding a PR to an existing Stack is covered by the sandbox suite

## Blocked by

- 53: Sweep for missed changes and outside merges
- 69: Promote a chain, or explain the refusal

## Background

[T12](12-inferred-stacks.md), [T14](14-runtime-architecture.md)
