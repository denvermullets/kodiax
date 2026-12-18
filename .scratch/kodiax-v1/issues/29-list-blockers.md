# 29: List every blocker, its fix and the waiting time

Spec: [Kodiax v1](../spec.md) (Checks on GitHub)
Type: task
Status: ready-for-agent
Blocked by: 28

## What to build

The body of the `kodiax` check lists everything that stops a pull request merging, how to fix each item, and since when it has been waiting.

## Acceptance criteria

- [ ] Every reason code has text and a fix; a test fails if one has none
- [ ] All blockers are listed, the most important first, matching the title
- [ ] Times read "waiting since 14:05" and need no refresh; the timezone is clear
- [ ] An unrequested PR says how to request a merge and lists its blockers, but not running checks
- [ ] The body has a fixed order, so later sections fit in as the spec sets out

## Blocked by

- 28: Publish the `kodiax` check with state and title

## Background

[T13](13-decision-history.md)
