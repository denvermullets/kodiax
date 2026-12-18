# 80: Close the parity gaps

Spec: [Kodiax v1](../spec.md) (Testing Decisions)
Type: task
Status: ready-for-agent
Blocked by: 27, 33, 39, 54, 55, 56, 57, 58, 63, 65, 67, 70, 73, 74, 75, 76, 77, 79

## What to build

Kodiax v1 is shown to be complete against its spec and ready for a trial on a real repo.

## Acceptance criteria

- [ ] The list of config keys without Parity Cases is empty
- [ ] Every intentional difference and numbered reading has at least one case
- [ ] Every reason code is produced by at least one test
- [ ] All Parity Cases and the full sandbox suite pass
- [ ] Every item under "Not yet tested against GitHub" is settled or recorded as still open
- [ ] Every user story in the spec is met, or the gap is listed here
- [ ] Cutover and return steps for one repo are written down, including removing a required Kodiak check

## Blocked by

- 27: Check the in-memory GitHub against the sandbox
- 33: Hold PRs that would break the config
- 39: Settle `rebase_fast_forward` and workflow-file PRs on real GitHub
- 54: Survive a crash or overlapping copies during a merge
- 55: Settle server errors and unknown merge results
- 56: Wait out outages and rate limits
- 57: Contain internal errors, lost access and missing permissions
- 58: Rebuild Queues after losing the database
- 63: Apply the remaining update settings to Stacks
- 65: Whole-Stack Label with later PRs, conflicts and priority
- 67: Correct commit messages across a Stack
- 70: Add later PRs, and respect an unstack
- 73: Required checks and labels, and the `in_stack` condition
- 74: Publish the `kodiax/merge-rules` check
- 75: Team conditions and approvals
- 76: Show recent activity on the check
- 77: Delete old Decisions and webhook deliveries
- 79: Add expected Decisions for open PRs to the report

## Background

[T16](16-proving-parity.md)
