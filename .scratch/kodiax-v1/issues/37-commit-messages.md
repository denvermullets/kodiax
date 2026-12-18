# 37: Commit message settings

Spec: [Kodiax v1](../spec.md) (Parity)
Type: task
Status: ready-for-agent
Blocked by: 36

## What to build

Merge and squash commits carry the title and body the config asks for.

## Acceptance criteria

- [ ] Every `merge.message` key works as the parity matrix describes, with Parity Cases
- [ ] The number is added as `Title (#123)`, and only when the title is not GitHub's default
- [ ] HTML comments are stripped after the body is cut
- [ ] `pull_request` is accepted as well as `pull_request_body`
- [ ] Co-author and URL trailers are correct, and no co-author appears twice
- [ ] One squash merge in the sandbox has the expected title and body

## Blocked by

- 36: Merge methods and method labels

## Background

[T07](07-parity-boundaries.md)
