# 43: Merge allowed dependency updates

Spec: [Kodiax v1](../spec.md) (Parity)
Type: task
Status: ready-for-agent
Blocked by: 34

## What to build

Dependabot and Renovate pull requests merge without a label when every version bump is of an allowed type.

## Acceptance criteria

- [ ] The author must be in the listed usernames
- [ ] Dependabot and Renovate titles and bodies are both understood
- [ ] In a grouped PR, every bump must be allowed
- [ ] If any version cannot be read, this setting does not request a merge, and the check says so
- [ ] A PR not requested by this setting can still be requested by label

## Blocked by

- 34: Parity Case runner, with label, title and draft settings

## Background

[T07](07-parity-boundaries.md)
