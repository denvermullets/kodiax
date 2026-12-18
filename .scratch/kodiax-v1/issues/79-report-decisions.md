# 79: Add expected Decisions for open PRs to the report

Spec: [Kodiax v1](../spec.md) (Testing Decisions)
Type: task
Status: ready-for-agent
Blocked by: 42, 43, 47, 49, 78

## What to build

The report shows what Kodiax would do with each open pull request now, so surprises are found before cutover.

## Acceptance criteria

- [ ] Each open PR has its expected Decision, reasons and next action
- [ ] It uses the same decision function as the running app
- [ ] It includes approvals and updates Kodiax would make, and the expected Queue order
- [ ] PRs that would merge or be approved at once are shown first
- [ ] It still writes nothing to GitHub

## Blocked by

- 42: Approve automatically, and again after dismissal
- 43: Merge allowed dependency updates
- 47: `update.always`, autoupdate label and other update settings
- 49: Priority label and `prioritize_ready_to_merge`
- 78: Report config problems and differences for a repo

## Background

[T16](16-proving-parity.md)
