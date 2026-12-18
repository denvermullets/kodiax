# 64: Land a whole Stack with the Whole-Stack Label

Spec: [Kodiax v1](../spec.md) (Stacks)
Type: task
Status: ready-for-agent
Blocked by: 62

## What to build

One label on any pull request in a Native Stack lands the whole Stack together once all of it is ready.

## Acceptance criteria

- [ ] `merge.whole_stack_label` defaults to `"automerge-stack"` and can be set only in `.kodiax.toml`
- [ ] The default works in repos that still use a Kodiak Config
- [ ] Any open PR in the Stack can carry it, with the same meaning
- [ ] Nothing lands until every PR is ready, even if some have Automerge Labels
- [ ] Every PR must meet the bar for joining before the Stack takes a Queue Entry
- [ ] If one fails, nothing more is sent and the entry drops out
- [ ] Removing the label before the merge is sent cancels the request
- [ ] A three-PR Stack lands from one label in the sandbox

## Blocked by

- 62: Keep a Stack's place in the Queue, including partial failure

## Background

[T08](08-stack-merge-semantics.md)
