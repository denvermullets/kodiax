# 51: React to all PR, review and check events, combining bursts

Spec: [Kodiax v1](../spec.md) (Noticing changes)
Type: task
Status: ready-for-agent
Blocked by: 35

## What to build

Anything that happens on a pull request is reflected promptly, without repeating work during a burst of events.

## Acceptance criteria

- [ ] Every PR, review, review thread, check and commit status row in the spec's table triggers an evaluation
- [ ] A check or status event evaluates every open PR with that head commit
- [ ] Several events for one PR within a few seconds become one evaluation, and the last change is never missed
- [ ] Evaluations of the same PR never overlap
- [ ] Events arriving out of order give the right final Decision

## Blocked by

- 35: Protections, rulesets, review and check settings

## Background

[T14](14-runtime-architecture.md)
