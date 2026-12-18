# 30: Find the repo config that applies

Spec: [Kodiax v1](../spec.md) (Config files)
Type: task
Status: ready-for-agent
Blocked by: 28

## What to build

A repo with a Kodiak Config works unedited. A repo with `.kodiax.toml` uses that instead. The check says which file was used.

## Acceptance criteria

- [ ] `.kodiax.toml` replaces the Kodiak Config entirely, with no overlay
- [ ] Either name works in the repo root or `.github/`; identical copies are fine, and differing ones are an error naming both
- [ ] Config comes from the PR's base branch, not the default branch or the PR itself
- [ ] The configured Automerge Label is used, as a string or an array
- [ ] With no config, Kodiax does nothing and posts nothing
- [ ] A file that cannot be parsed stops Kodiax acting on the PR
- [ ] Parsed configs are cached by file version

## Blocked by

- 28: Publish the `kodiax` check with state and title

## Background

[T06](06-config-resolution.md)
