# 46: Handle failed updates and checks that never start

Spec: [Kodiax v1](../spec.md) (Branch updates)
Type: task
Status: ready-for-agent
Blocked by: 45

## What to build

A pull request that cannot be updated or tested steps aside, says why, and lets the Queue move on.

## Acceptance criteria

- [ ] A push during an update makes it fail safely, and the PR is evaluated again
- [ ] Temporary errors are retried three times with increasing delays
- [ ] Permanent ones, such as a fork that does not allow edits, are not retried and keep the labels
- [ ] A conflict found while updating is handled like any other conflict
- [ ] A required check not started after 10 minutes makes the PR give up the Front and names the check
- [ ] It is eligible again, at the back, when the check reports or the PR changes
- [ ] The deadline is stored and survives a restart

## Blocked by

- 45: Update the Front with a merge commit

## Background

[T10](10-branch-updates.md)
