# 65: Whole-Stack Label with later PRs, conflicts and priority

Spec: [Kodiax v1](../spec.md) (Stacks, Queue)
Type: task
Status: ready-for-agent
Blocked by: 49, 64

## What to build

A Stack with the Whole-Stack Label behaves sensibly when it changes while waiting.

## Acceptance criteria

- [ ] A PR added to the Stack is covered, and makes the entry leave the Queue until every PR is ready
- [ ] A conflict comments on the conflicting PR and leaves the Whole-Stack Label; the merge resumes after the fix
- [ ] A priority label on any PR moves the whole entry up
- [ ] Under Automerge Labels, a priority label counts only on a PR about to land
- [ ] If the PR carrying the label leaves the Stack or closes, the request goes with it, and the check says so

## Blocked by

- 49: Priority label and `prioritize_ready_to_merge`
- 64: Land a whole Stack with the Whole-Stack Label

## Background

[T08](08-stack-merge-semantics.md), [T09](09-queue-model.md)
