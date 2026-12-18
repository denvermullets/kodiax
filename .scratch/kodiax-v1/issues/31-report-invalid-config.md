# 31: Report invalid config and unknown keys

Spec: [Kodiax v1](../spec.md) (Config files)
Type: task
Status: ready-for-agent
Blocked by: 30

## What to build

When a config is wrong, the check on each affected pull request says exactly what to fix, and nothing merges until it is fixed.

## Acceptance criteria

- [ ] Broken TOML, a wrong type or a bad `version` stops merging, updating and approving, with a failed check
- [ ] There is no fallback to another file or an earlier version
- [ ] Every key in the parity matrix is recognised, with its documented type and default, deprecated names included
- [ ] An unknown key is a warning in a Kodiak Config, and an error suggesting the closest key in `.kodiax.toml`
- [ ] Kodiax-only keys in a Kodiak Config count as unknown
- [ ] `label_rules` in `.kodiax.toml` is an error saying it is not built yet
- [ ] The list of keys is rechecked against Kodiak's public config reference, because the research says 38 but lists 36 plus three older names

## Blocked by

- 30: Find the repo config that applies

## Background

[T06](06-config-resolution.md)
