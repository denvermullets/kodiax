# 81: Run on your personal repo for a week

Spec: [Kodiax v1](../spec.md) (Testing Decisions)
Type: task
Status: ready-for-human
Blocked by: 80

## What to build

Kodiax runs on the user's personal repo for a week, as the last gate before any company repo.

## Acceptance criteria

- [ ] The repo's report has been reviewed
- [ ] Kodiax runs for seven days with real pull requests, including at least one Stack
- [ ] There is no wrong merge, update or approval
- [ ] A wrong merge or approval gets a Parity Case that reproduces it, and the week restarts after the fix
- [ ] The result is recorded here

## Blocked by

- 80: Close the parity gaps

## Background

[T16](16-proving-parity.md)
