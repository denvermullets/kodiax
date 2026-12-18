# 60: Land ready PRs from the bottom

Spec: [Kodiax v1](../spec.md) (Stacks)
Type: task
Status: ready-for-agent
Blocked by: 36, 38, 40, 41, 59

## What to build

In an up-to-date Native Stack, ready pull requests with Automerge Labels land from the bottom, while the rest wait.

## Acceptance criteria

- [ ] The longest run of requested, ready PRs lands in one merge, without waiting for more
- [ ] An upper PR waits until all below are requested and ready, even if GitHub shows it as clean
- [ ] A draft, blocked, disabled, conflicting or closed PR stops itself and those above, not those below
- [ ] The whole Stack is read again just before sending; a label removed later is recorded as too late
- [ ] A conflict comments on, and removes labels from, only the conflicting PR
- [ ] Until later tickets, only runs with one merge method and GitHub's default messages land; others wait with an explanation
- [ ] `rebase_fast_forward` is reported as unsupported on Native Stacks
- [ ] Results are read for each PR, because GitHub's docs disagree on partial failures
- [ ] Branches are deleted only once no open PR uses them as a base
- [ ] The sandbox suite covers landing the bottom, a middle and the top PR

## Blocked by

- 36: Merge methods and method labels
- 38: Delete branches after merging
- 40: Handle conflicts, keeping `risk-0`
- 41: Respect Disabled Labels
- 59: Recognise Native Stacks and show the Stack table

## Background

[T05](05-drive-a-stack.md), [T08](08-stack-merge-semantics.md)
