# 71: Rules by author, label and branch that require approvals

Spec: [Kodiax v1](../spec.md) (Merge Rules)
Type: task
Status: ready-for-agent
Blocked by: 35

## What to build

A repo can require more approvals for certain authors, labels or target branches, and an unmet rule is named on the check.

## Acceptance criteria

- [ ] `[[merge_rules]]` in `.kodiax.toml` supports `if` with `authors`, `labels` and `target_branches`, and `require` with `approvals` and `approvals_from_users`
- [ ] All conditions must match; a list means any of them; no `if` means every PR
- [ ] `name` is required and unique, and at least one requirement is needed; mistakes are config errors
- [ ] Every matching rule applies, and one approval can count towards several
- [ ] Only people with write access count, by their latest review; bots, Kodiax included, do not
- [ ] `approvals` is a total, and a rule never loosens GitHub's requirements
- [ ] An unmet rule keeps the PR out of the Queue and says what is missing
- [ ] Parts of the rule format not built yet are refused as errors, never ignored

## Blocked by

- 35: Protections, rulesets, review and check settings

## Background

[T11](11-merge-and-label-rules.md)
