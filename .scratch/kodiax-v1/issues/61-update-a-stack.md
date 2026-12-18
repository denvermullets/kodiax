# 61: Update a Stack from the bottom up

Spec: [Kodiax v1](../spec.md) (Stacks, Branch updates)
Type: task
Status: ready-for-agent
Blocked by: 46, 60

## What to build

On a strict trunk, Kodiax brings a Stack up to date itself, so nobody presses "Rebase stack".

## Acceptance criteria

- [ ] Only the PRs about to land are updated, from the bottom up, waiting for each new head
- [ ] Merge updates are used
- [ ] A Stack that fails partway keeps the PRs already updated and continues from there
- [ ] After a partial landing, GitHub's own rebase of the PRs above is not treated as a person's push
- [ ] If that rebase conflicts, the PR above is explained
- [ ] How updates work stays hidden in the GitHub module
- [ ] A stale Stack is updated and landed in the sandbox, with approvals kept

## Blocked by

- 46: Handle failed updates and checks that never start
- 60: Land ready PRs from the bottom

## Background

[T05](05-drive-a-stack.md), [T10](10-branch-updates.md)
