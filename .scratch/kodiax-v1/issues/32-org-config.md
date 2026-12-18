# 32: Fall back to the Org Config

Spec: [Kodiax v1](../spec.md) (Config files)
Type: task
Status: ready-for-agent
Blocked by: 30

## What to build

A repo without its own config uses the one in the organisation's `.github` repo.

## Acceptance criteria

- [ ] It is used only when the repo has no config of either name, and any repo file replaces it entirely
- [ ] The lookup and errors are the same, on the `.github` repo's default branch
- [ ] An unreadable or missing `.github` repo counts as no Org Config
- [ ] The check names the Org Config as the source

## Blocked by

- 30: Find the repo config that applies

## Background

[T06](06-config-resolution.md)
