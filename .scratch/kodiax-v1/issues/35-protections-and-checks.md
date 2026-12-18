# 35: Protections, rulesets, review and check settings

Spec: [Kodiax v1](../spec.md) (Parity)
Type: task
Status: ready-for-agent
Blocked by: 34

## What to build

Kodiax merges only what GitHub's own rules allow, and the check names the rule in the way.

## Acceptance criteria

- [ ] Classic protection and rulesets both count, including wildcards; an unprotected target branch is left alone with an explanation
- [ ] Missing approvals, requested changes, failed, missing or running checks, unresolved conversations and other rules each give their own reason
- [ ] Skipped checks pass; neutral ones pass unless `block_on_neutral_required_check_runs` is set
- [ ] `dont_wait_on_status_checks` never overrides a check GitHub requires, and a listed optional check never blocks
- [ ] `block_on_reviews_requested` waits while any review request is outstanding
- [ ] A branch that requires GitHub's merge queue is left alone with an explanation
- [ ] If GitHub requires the `kodiax` check, Kodiax detects it and says so
- [ ] Each of these has a Parity Case

## Blocked by

- 34: Parity Case runner, with label, title and draft settings

## Background

[T07](07-parity-boundaries.md)
