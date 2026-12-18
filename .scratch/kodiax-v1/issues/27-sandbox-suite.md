# 27: Check the in-memory GitHub against the sandbox

Spec: [Kodiax v1](../spec.md) (Testing Decisions)
Type: task
Status: ready-for-agent
Blocked by: 26

## What to build

A developer can run one command that shows the in-memory GitHub behaves like the real one, so the fast tests can be trusted.

## Acceptance criteria

- [ ] The same expectations run against both implementations
- [ ] It covers reading a PR, merging, a refused merge, and a merge accepted but later failing
- [ ] It runs on demand, not on every CI run, and only touches disposable sandbox branches
- [ ] It cleans up what it creates, and does so after a failure too
- [ ] Later tickets that add GitHub calls can add cases easily

## Blocked by

- 26: Merge one labelled PR on real GitHub

## Background

[T05](05-drive-a-stack.md), [T14](14-runtime-architecture.md)
