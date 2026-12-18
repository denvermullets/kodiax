# 63: Apply the remaining update settings to Stacks

Spec: [Kodiax v1](../spec.md) (Branch updates)
Type: task
Status: ready-for-agent
Blocked by: 47, 48, 61

## What to build

Update settings mean the same thing on a Stack as on a single pull request.

## Acceptance criteria

- [ ] `update.always` and the autoupdate label update from the bottom to the highest PR they cover, including those below it
- [ ] `update.method = "rebase"` works on Stacks, with no duplicate commits
- [ ] Where the trunk requires signed commits, a rebase update is refused with an explanation
- [ ] An ignored author's PR that needs an update stops itself and those above, with an explanation
- [ ] A rebase-updated Stack lands in the sandbox

## Blocked by

- 47: `update.always`, autoupdate label and other update settings
- 48: Rebase updates and the signed-commit clash
- 61: Update a Stack from the bottom up

## Background

[T10](10-branch-updates.md)
