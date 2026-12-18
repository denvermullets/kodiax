# 34: Parity Case runner, with label, title and draft settings

Spec: [Kodiax v1](../spec.md) (Parity, Testing Decisions)
Type: task
Status: ready-for-agent
Blocked by: 31

## What to build

Kodiak's settings for requesting and blocking a merge work as documented, proved by the first Parity Cases.

## Acceptance criteria

- [ ] A Parity Case is a set of facts, an expected Decision and a named source
- [ ] A test lists every config key and fails if one has no case; keys for later tickets are on an explicit pending list
- [ ] `require_automerge_label`, `do_not_merge`, `blocking_labels`, `blocking_title_regex` and both older names work, and old and new names together both apply
- [ ] Labels ignore case; title patterns match anywhere and ignore case, with `^` still anchoring
- [ ] Drafts never merge
- [ ] `show_missing_automerge_label_message = false` hides only the hint on how to request a merge
- [ ] Each key has a case where it changes the Decision and one where it does not
- [ ] Cases use made-up names, never company config

## Blocked by

- 31: Report invalid config and unknown keys

## Background

[T07](07-parity-boundaries.md), [T16](16-proving-parity.md), [T20](20-observe-live-kodiak.md)
