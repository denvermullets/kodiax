# 49: Priority label and `prioritize_ready_to_merge`

Spec: [Kodiax v1](../spec.md) (Queue)
Type: task
Status: ready-for-agent
Blocked by: 45

## What to build

An urgent pull request can go first, without costing the interrupted one its place.

## Acceptance criteria

- [ ] A priority label takes the Front at once, unless a merge has been sent
- [ ] The interrupted entry stays next in line
- [ ] Several priority entries follow normal order and do not interrupt each other
- [ ] With `prioritize_ready_to_merge`, an entry needing no update passes ordinary entries, never priority ones
- [ ] The check explains an interruption
- [ ] Both keys have Parity Cases

## Blocked by

- 45: Update the Front with a merge commit

## Background

[T09](09-queue-model.md)
