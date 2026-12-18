# 24: Turn a webhook into a stored Decision

Spec: [Kodiax v1](../spec.md) (Modules, Decisions)
Type: task
Status: ready-for-agent
Blocked by: 23

## What to build

When a pull request changes, Kodiax reads its current state and stores a Decision saying whether it is requested and ready. This sets up both test seams: the pure decision function, and the whole app against an in-memory GitHub.

## Acceptance criteria

- [ ] The GitHub module has an interface in Kodiax's terms and an in-memory implementation
- [ ] The decision function takes a snapshot, including the current time, and makes no network, database or clock calls
- [ ] An evaluation uses state read from GitHub, not webhook contents; a test shows a stale payload is ignored
- [ ] Not requested, draft and ready PRs give different conclusions, with stable reason codes
- [ ] A Decision stores the PR, head commit, time, trigger, start of the wait, conclusion, reasons and facts, and no code, diffs or PR descriptions
- [ ] An unchanged conclusion only refreshes the last checked time
- [ ] Commit IDs of 40 and 64 characters both work
- [ ] Until config is read, `automerge` is the only Automerge Label

## Blocked by

- 23: Save each signed webhook exactly once

## Background

[T13](13-decision-history.md), [T14](14-runtime-architecture.md)
