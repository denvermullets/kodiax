# 67: Correct commit messages across a Stack

Spec: [Kodiax v1](../spec.md) (Stacks)
Type: task
Status: ready-for-agent
Blocked by: 37, 66

## What to build

Every pull request in a Stack lands with the commit message its config asks for.

## Acceptance criteria

- [ ] One merge is used when GitHub's settings already give every PR below the top its configured message
- [ ] Otherwise, under Automerge Labels, PRs land one at a time, each with its own message
- [ ] Under a Whole-Stack Label, the Stack waits
- [ ] In both cases the check names the GitHub setting that would help, if there is one
- [ ] Custom titles include the PR number and co-author lines, which GitHub does not add
- [ ] The behaviour with GitHub's squash title set to "PR title" is checked in the sandbox

## Blocked by

- 37: Commit message settings
- 66: Stacks with differing merge methods

## Background

[T08](08-stack-merge-semantics.md)
