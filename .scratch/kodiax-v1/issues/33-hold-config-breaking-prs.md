# 33: Hold PRs that would break the config

Spec: [Kodiax v1](../spec.md) (Config files)
Type: task
Status: ready-for-agent
Blocked by: 31

## What to build

A pull request that would leave the config invalid is held, with the problem shown on that pull request.

## Acceptance criteria

- [ ] The proposed file is checked, and its errors and warnings appear on that PR
- [ ] The PR is held if the resulting config would be invalid, including by creating differing copies
- [ ] The PR itself is still judged by the config on its base branch
- [ ] A PR that repairs an invalid config says a person must merge it

## Blocked by

- 31: Report invalid config and unknown keys

## Background

[T06](06-config-resolution.md)
