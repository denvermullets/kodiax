# 68: Explain unlinked chains

Spec: [Kodiax v1](../spec.md) (Inferred Stacks)
Type: task
Status: ready-for-agent
Blocked by: 59

## What to build

Someone who made a chain without linking it can see why an upper pull request is waiting and how to fix it.

## Acceptance criteria

- [ ] Inferred Stacks are found from base and head branches
- [ ] A requested upper PR waits, with two fixes: link the chain on GitHub, or add the Whole-Stack Label
- [ ] Until Promotion is built, the text offers only the first fix
- [ ] A requested bottom PR still merges alone, and its check mentions the chain without blocking
- [ ] After it lands, its branch stays while the PR above uses it, and that PR's check says its base has merged
- [ ] Kodiax never retargets a PR
- [ ] It is checked in the sandbox that plain `gh pr create --base` leaves an Inferred Stack

## Blocked by

- 59: Recognise Native Stacks and show the Stack table

## Background

[T12](12-inferred-stacks.md)
