# 22: App starts with Postgres, a health endpoint and real CI

Spec: [Kodiax v1](../spec.md) (Runtime)
Type: task
Status: ready-for-agent
Blocked by: none

## What to build

An operator can start Kodiax on a laptop with one documented command and see that it is healthy. CI runs the real tests instead of a placeholder.

## Acceptance criteria

- [ ] One Elixir application with Phoenix as a JSON-only backend, Postgres and Oban; no LiveView, templates or assets
- [ ] The health endpoint reports healthy with Postgres available and unhealthy without it
- [ ] CI runs formatting, compilation with warnings as errors, and tests against a real Postgres
- [ ] The CI job is still called `test`, because the sandbox ruleset requires a check with that name
- [ ] Setup steps are written down

## Blocked by

- None (can start immediately)

## Background

[T14](14-runtime-architecture.md)
