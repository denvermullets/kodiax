# 23: Save each signed webhook exactly once

Spec: [Kodiax v1](../spec.md) (Noticing changes)
Type: task
Status: ready-for-agent
Blocked by: 22

## What to build

GitHub can deliver webhooks to Kodiax. Each genuine delivery is kept once and queued for work; anything else is refused.

## Acceptance criteria

- [ ] A correctly signed delivery is saved with its job in one transaction before the reply
- [ ] A missing or wrong signature is refused and nothing is saved
- [ ] A repeated delivery ID already saved is accepted but creates no second job
- [ ] If saving fails, the reply is an error
- [ ] The webhook secret is never logged

## Blocked by

- 22: App starts with Postgres, a health endpoint and real CI

## Background

[T14](14-runtime-architecture.md)
