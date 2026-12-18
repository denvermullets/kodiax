# 45: Update the Front with a merge commit

Spec: [Kodiax v1](../spec.md) (Branch updates)
Type: task
Status: ready-for-agent
Blocked by: 44

## What to build

On a strict trunk, the pull request at the Front is brought up to date, waits for its checks and lands without anyone touching it.

## Acceptance criteria

- [ ] Only the Front is updated, and only when GitHub requires it
- [ ] The update is recorded before sending and names the expected head commit
- [ ] The old head being returned at first is handled: Kodiax waits for the new one
- [ ] Required checks must pass on the new commit, and approvals are confirmed again
- [ ] GitHub's "viewer can update branch" field is not relied on
- [ ] An out-of-date PR is updated and merged in the sandbox

## Blocked by

- 44: Queue PRs by eligible time, on strict and other trunks

## Background

[T10](10-branch-updates.md)
