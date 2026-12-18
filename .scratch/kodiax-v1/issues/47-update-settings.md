# 47: `update.always`, autoupdate label and other update settings

Spec: [Kodiax v1](../spec.md) (Branch updates, Gaps filled by this spec)
Type: task
Status: ready-for-agent
Blocked by: 45

## What to build

Repos that ask for earlier or fewer branch updates get them, as Kodiak documents.

## Acceptance criteria

- [ ] `update.always`, `update.require_automerge_label`, `update.autoupdate_label`, `optimistic_updates` and `update_branch_immediately` work as documented
- [ ] `update.ignored_usernames` and its older name are honoured, and the autoupdate label overrides them
- [ ] On a strict trunk, an ignored author's out-of-date PR is not updated or queued, and the check says a person must update it
- [ ] `update.always` with `do_not_merge` keeps PRs fresh without merging
- [ ] An updated PR that already has the newest trunk is not updated again
- [ ] Each key has Parity Cases

## Blocked by

- 45: Update the Front with a merge commit

## Background

[T10](10-branch-updates.md)
