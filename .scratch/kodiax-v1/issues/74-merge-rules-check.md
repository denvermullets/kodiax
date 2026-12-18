# 74: Publish the `kodiax/merge-rules` check

Spec: [Kodiax v1](../spec.md) (Checks on GitHub)
Type: task
Status: ready-for-agent
Blocked by: 71

## What to build

A repo admin can require `kodiax/merge-rules` in GitHub, so the merge button cannot skip Merge Rules.

## Acceptance criteria

- [ ] It appears on every PR where a `.kodiax.toml` applies, even with no rules, and nowhere else
- [ ] It passes when nothing is unmet, stays pending while a rule is unmet, and fails only for a broken config or something unreadable such as a team
- [ ] It gives each unmet rule and what is missing; `kodiax` gives one line and points to it
- [ ] Config errors appear in full on `kodiax`, and this check points there
- [ ] It keeps updating on drafts and PRs with a Disabled Label
- [ ] Kodiax does not wait for its own check if GitHub requires it
- [ ] Requiring it in the sandbox blocks the merge button until the rule is met

## Blocked by

- 71: Rules by author, label and branch that require approvals

## Background

[T11](11-merge-and-label-rules.md), [T13](13-decision-history.md)
