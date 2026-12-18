# 39: Settle `rebase_fast_forward` and workflow-file PRs on real GitHub

Spec: [Kodiax v1](../spec.md) (Not yet tested against GitHub)
Type: task
Status: ready-for-agent
Blocked by: 27, 36

## What to build

Two open questions are answered by trying them in the sandbox, and Kodiax behaves according to the answers.

## Acceptance criteria

- [ ] It is known whether an App can fast-forward a protected branch, under classic protection and under a ruleset, without bypass rights
- [ ] If it can, `rebase_fast_forward` works on single PRs; if not, it is reported as unsupported and added to the spec's intentional differences
- [ ] It is known whether merging or updating a PR that changes workflow files needs Workflows write
- [ ] If it does, the spec's permission list is updated, and the missing permission is explained on the PR
- [ ] The evidence is recorded in this ticket

## Blocked by

- 27: Check the in-memory GitHub against the sandbox
- 36: Merge methods and method labels

## Background

[T07](07-parity-boundaries.md)
