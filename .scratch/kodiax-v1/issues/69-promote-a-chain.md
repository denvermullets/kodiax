# 69: Promote a chain, or explain the refusal

Spec: [Kodiax v1](../spec.md) (Inferred Stacks)
Type: task
Status: ready-for-agent
Blocked by: 64, 68

## What to build

Adding the Whole-Stack Label to any pull request in an unlinked chain links it into a Native Stack, which then lands like any other.

## Acceptance criteria

- [ ] Promotion happens as soon as the label is added, covering every open PR from the trunk to the top
- [ ] Automerge Labels, risk labels and `require_automerge_label = false` never cause it
- [ ] Nothing is linked, and the labelled PR explains why, if the chain splits, a PR is from a fork, the bottom does not target a protected branch, a PR is disabled, or GitHub refuses
- [ ] It is recorded before sending, with its PRs and label event, and a crash does not repeat it
- [ ] The check and Decision say Kodiax linked the PRs; there is no comment
- [ ] The unlinked-chain text now offers both fixes
- [ ] A chain containing a draft is promoted in the sandbox, or the refusal is explained

## Blocked by

- 64: Land a whole Stack with the Whole-Stack Label
- 68: Explain unlinked chains

## Background

[T12](12-inferred-stacks.md)
