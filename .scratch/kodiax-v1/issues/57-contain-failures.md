# 57: Contain internal errors, lost access and missing permissions

Spec: [Kodiax v1](../spec.md) (Acting and recovering)
Type: task
Status: ready-for-agent
Blocked by: 53

## What to build

A bug or lost access affects only the pull requests involved, and the operator can see what is wrong.

## Acceptance criteria

- [ ] After 5 failed tries on one PR, it leaves the Queue and its check says "Kodiax hit an internal error"; details go to the log
- [ ] It is tried again when the PR changes or Kodiax restarts, not by the sweep, and gets no `kodiax:disabled`
- [ ] Other PRs keep moving
- [ ] Work stops for a suspended or uninstalled App, or a removed repo
- [ ] A missing permission is logged by name, and nothing that depends on it merges
- [ ] Logs contain no tokens, secrets or code

## Blocked by

- 53: Sweep for missed changes and outside merges

## Background

[T18](18-failure-and-recovery.md)
