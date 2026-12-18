# 21: Give the sandbox App its missing access

Spec: [Kodiax v1](../spec.md) (GitHub App access)
Type: task
Status: ready-for-human
Blocked by: none

## What to build

The sandbox App can publish checks and receive every event Kodiax v1 needs, only on the sandbox repo. A person does this in GitHub's settings and approves the new permissions on the installation.

## Acceptance criteria

- [ ] The App has Contents, Pull requests and Checks write, and Metadata, Commit statuses and Administration read
- [ ] It also receives review thread, branch protection and ruleset events, along with those it already had
- [ ] The installation covers only the sandbox repo
- [ ] The new permissions are approved on the installation, not just requested
- [ ] Credentials stay outside the repo

## Blocked by

- None (can start immediately)

## Background

[T04](04-sandbox-app-and-repo.md), [T14](14-runtime-architecture.md), [T19](19-check-publishing-limits.md)
