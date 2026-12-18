# 75: Team conditions and approvals

Spec: [Kodiax v1](../spec.md) (Merge Rules)
Type: task
Status: ready-for-agent
Blocked by: 52, 72

## What to build

A rule can match an author's team or require approval from a team.

## Acceptance criteria

- [ ] `author_teams` works in `if` and `unless`, and `require.approvals_from_teams` works
- [ ] A list of teams needs one approval from any of them; an author on the team still needs another member
- [ ] A misspelled or unreadable team holds the PR and says why
- [ ] Membership is cached for an hour, cleared by team and membership events, and always read again just before merging
- [ ] The need for org Members read is documented
- [ ] It is tested against the in-memory GitHub; a check on a real organisation is done if one is available, and otherwise recorded here as not done

## Blocked by

- 52: React to pushes, protection, config and install changes
- 72: Path conditions, exclusions and uncertainty

## Background

[T11](11-merge-and-label-rules.md), [T14](14-runtime-architecture.md)
