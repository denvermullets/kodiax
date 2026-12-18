# 59: Recognise Native Stacks and show the Stack table

Spec: [Kodiax v1](../spec.md) (Stacks, Checks on GitHub)
Type: task
Status: ready-for-agent
Blocked by: 29, 44

## What to build

Every pull request in a Native Stack shows the same table of the whole Stack, so a person can see what holds it from any of them.

## Acceptance criteria

- [ ] A Stack's order and members come from GitHub, and a change to one PR evaluates them all
- [ ] The table runs bottom to top, marks the current PR, and shows requested, ready and main blocker for each
- [ ] One sentence above says what lands next and what is holding it
- [ ] The trunk's config and protections apply to every PR in the Stack
- [ ] Decisions from one evaluation share an identifier, and each names the PR it waits on
- [ ] Only checks whose text differs are refreshed
- [ ] Stacks are still not merged

## Blocked by

- 29: List every blocker, its fix and the waiting time
- 44: Queue PRs by eligible time, on strict and other trunks

## Background

[T08](08-stack-merge-semantics.md), [T13](13-decision-history.md)
