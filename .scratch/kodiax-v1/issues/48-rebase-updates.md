# 48: Rebase updates and the signed-commit clash

Spec: [Kodiax v1](../spec.md) (Branch updates)
Type: task
Status: ready-for-agent
Blocked by: 45

## What to build

A repo can choose rebase updates, and is told clearly when that cannot work.

## Acceptance criteria

- [ ] `update.method` accepts `"merge"` (the default) and `"rebase"`, in `.kodiax.toml` only
- [ ] After a rebase, the check says local copies need syncing
- [ ] Where the trunk requires signed commits, the PR is not updated; the check explains and suggests `"merge"`
- [ ] A rebase conflict leaves the branch unchanged and is handled like any other conflict
- [ ] A rebase update works in the sandbox

## Blocked by

- 45: Update the Front with a merge commit

## Background

[T10](10-branch-updates.md)
