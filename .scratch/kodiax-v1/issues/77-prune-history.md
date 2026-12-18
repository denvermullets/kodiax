# 77: Delete old Decisions and webhook deliveries

Spec: [Kodiax v1](../spec.md) (Decisions, Noticing changes)
Type: task
Status: ready-for-agent
Blocked by: 24

## What to build

History is kept as long as promised and the database does not grow without limit.

## Acceptance criteria

- [ ] A daily job deletes Decisions older than 12 months and raw deliveries older than 7 days, in small batches
- [ ] The 12 months is a server-wide setting
- [ ] An open PR always keeps its latest Decision
- [ ] History stays for that time even if the App is uninstalled
- [ ] A delivery whose job has not finished is not deleted

## Blocked by

- 24: Turn a webhook into a stored Decision

## Background

[T13](13-decision-history.md), [T14](14-runtime-architecture.md)
