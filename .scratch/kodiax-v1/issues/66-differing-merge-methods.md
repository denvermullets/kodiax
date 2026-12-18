# 66: Stacks with differing merge methods

Spec: [Kodiax v1](../spec.md) (Stacks)
Type: task
Status: ready-for-agent
Blocked by: 64

## What to build

A Stack whose pull requests use different merge methods lands correctly or explains why it waits.

## Acceptance criteria

- [ ] Under Automerge Labels, each run of PRs with the same method lands separately from the bottom
- [ ] The Stack keeps the Front between steps, and the check says it is landing in steps
- [ ] Under a Whole-Stack Label it waits, and names the PRs that differ

## Blocked by

- 64: Land a whole Stack with the Whole-Stack Label

## Background

[T08](08-stack-merge-semantics.md)
