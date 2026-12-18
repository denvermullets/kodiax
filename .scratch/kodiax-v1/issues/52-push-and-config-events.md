# 52: React to pushes, protection, config and install changes

Spec: [Kodiax v1](../spec.md) (Noticing changes)
Type: task
Status: ready-for-agent
Blocked by: 32, 44, 51

## What to build

Changes to a branch, its rules, the config or the installation reach every pull request they affect.

## Acceptance criteria

- [ ] A push to a target branch evaluates its Front and the requested PRs targeting it
- [ ] A protection or ruleset change evaluates open PRs targeting affected branches
- [ ] A config change evaluates every open PR reading config from that branch; an Org Config change does so for every repo using it, spread out
- [ ] Installing the App or adding repos evaluates everything open there, and builds Queues by label time, then PR number
- [ ] Each repo runs only a few ordinary evaluations at once, while merges, updates and Front checks have their own job queue

## Blocked by

- 32: Fall back to the Org Config
- 44: Queue PRs by eligible time, on strict and other trunks
- 51: React to all PR, review and check events, combining bursts

## Background

[T14](14-runtime-architecture.md)
