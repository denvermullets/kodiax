# 42: Approve automatically, and again after dismissal

Spec: [Kodiax v1](../spec.md) (Parity)
Type: task
Status: ready-for-agent
Blocked by: 34

## What to build

Pull requests with a listed label or author are approved by Kodiax, as the team's risk labels rely on today.

## Acceptance criteria

- [ ] `auto_approve_labels` and `auto_approve_usernames` work, ignoring case and any `[bot]` suffix
- [ ] Drafts are not approved until marked ready
- [ ] A dismissed approval is renewed, including after a push
- [ ] Kodiax does not approve twice while its approval stands
- [ ] An approval does not request a merge unless the label is also an Automerge Label; `risk-0` and `risk-1` examples show both cases
- [ ] Only the PR that itself matches is approved

## Blocked by

- 34: Parity Case runner, with label, title and draft settings

## Background

[T07](07-parity-boundaries.md), [T15](15-value-over-github-auto-merge.md), [T20](20-observe-live-kodiak.md)
