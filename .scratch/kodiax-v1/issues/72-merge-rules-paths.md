# 72: Path conditions, exclusions and uncertainty

Spec: [Kodiax v1](../spec.md) (Merge Rules)
Type: task
Status: ready-for-agent
Blocked by: 71

## What to build

A rule can cover certain files and leave out certain authors, labels or branches, and Kodiax holds the pull request when it cannot be sure.

## Acceptance criteria

- [ ] `if.paths` accepts globs, and `!` ignores individual files
- [ ] A PR touching both ignored and matching files still matches
- [ ] A renamed file counts under both paths
- [ ] `unless` takes the same conditions except `paths`, and any match skips the rule
- [ ] If GitHub will not return the full file list, the path condition counts as matching unless another condition rules the rule out, and the check says so

## Blocked by

- 71: Rules by author, label and branch that require approvals

## Background

[T11](11-merge-and-label-rules.md)
