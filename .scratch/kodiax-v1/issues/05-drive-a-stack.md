# Can an App drive a Native Stack to merge?

Map: [Kodiax v1 spec](../map.md)
Type: prototype
Status: resolved
Blocked by: 01, 04

## Question

With an installation token and branches required to be up to date, can Kodiax take a three-PR Native Stack from labelled to merged without a human pressing "Rebase stack"?

Try the bottom PR, a mid-stack PR and the whole stack, with each merge method. Record what happens to the remaining branches, approvals, checks and commit signatures, which webhooks arrive, and how many API calls it takes. The prototype is throwaway.

Added from [the stack API research](../research/github-stack-api.md):

- Use its closing list of experiment questions as the checklist.
- Main test: does GraphQL `updatePullRequestBranch` with `REBASE` work with an installation token, bottom-up through a Stack, without duplicate commits or lost approvals? Only user reports say it works on stacked PRs.
- GitHub's docs describe `merge-async` as all-or-nothing in one place, and say PRs below a failure stay merged in another. Find out which happens.
- Check whether GitHub's own stack auto-merge (`includeStack`) is live in the sandbox, whether an App can enable it, and whether it ever updates an out-of-date Stack.

## Answer

**Yes.** On 2026-12-18 an installation token took out-of-date three-PR Native Stacks to merged, with a strict "up to date" rule and with one required approval plus stale-approval dismissal. Nobody pressed "Rebase stack". Contents and Pull requests write were enough. Labels were not part of the test; they only decide when to start.

The working sequence: GraphQL `updatePullRequestBranch` with `REBASE` on each PR from the bottom up, waiting for each new head; wait for checks; `merge-async` on the highest PR to land; poll for the result.

**Bringing a Stack up to date**

- History stayed linear, with no duplicate commits once the PR above was rebased too. The Stack stayed linked and checks re-ran.
- The mutation is asynchronous. It returns the old head, and the new one appeared 2 to 3 seconds later.
- A conflict comes back at once as `PullRequest::RebaseConflictError`, leaving that branch unchanged.
- Approvals survived, and GitHub moved them to the new commits. Tested only with rebases that did not change the diff.
- Rebased commits are unsigned in effect: verification changes from `valid` to `unknown_key`. A trunk that requires signed commits was not tested. Squash and merge commits made by GitHub are `valid`; the rebase merge method puts the `unknown_key` commits on the trunk.
- REST `update-branch` returns 403 for stacked PRs.

**Merging**

- Merge, squash and rebase all work, with a separate commit or merge commit for each PR.
- Merging the bottom or middle PR lands it and everything below. GitHub then retargets and rebases the PRs above, and their checks re-run.
- If a PR above conflicts, it is retargeted but not rebased, and shows `DIRTY`. No comment or failure event was seen.
- A draft, closed or unchecked middle PR makes a merge from the top fail with **nothing** landed. A closed PR stays in the Stack and blocks it. These were all caught before merging began; a failure partway through a merge was not reproduced, so GitHub's "PRs below stay merged" wording remains untested.
- `merge-async` accepts merges that cannot succeed and reports failure only when polled. A stale Stack fails with `Required status check "test" is expected`, which does not say it is out of date.

**GitHub's own stack auto-merge**

- `includeStack` is live, and the App can enable it on PRs it opened. Enabling it on other people's PRs was not tested.
- It did not update a stale Stack in the 60 seconds observed. Once we rebased the Stack, GitHub merged all of it without another call.

**Reading state**

- An upper PR can show `CLEAN` while the bottom PR is `BEHIND`, so readiness must be judged over the whole Stack.
- `viewerCanUpdateBranch` was `false` on PRs the App then updated. Do not rely on it.

**Webhooks**

- Creating a Stack sends `stacked` for each PR. A rebase sends a forced `push`, then `synchronize`. A merge sends `closed` for each PR, and the PR above gets `edited` (base change), then `synchronize` if its rebase works.
- Dissolving a Stack sent nothing among the events the App subscribes to, so Kodiax must re-read Stacks.

**Cost for a three-PR Stack**

- Rebase: about 14 seconds and 12 GraphQL calls, of which 3 are mutations and the rest reads. Merge: 5 to 14 seconds and 4 to 7 REST calls, polling every 2 seconds. CI waiting is extra. The limits are 12,500 REST requests and 12,500 GraphQL points an hour.

**Evidence**: throwaway scripts and raw logs are in [sandbox/](../sandbox/), with results in [sandbox/results/](../sandbox/results/).

**Left on GitHub**: `sandbox/trunk`, sample Stack 4, the `sandbox-trunk` ruleset and "Allow auto-merge", kept for a signed-commit test. The other test PRs are closed and their branches deleted. `main` was not changed. The tunnel and listener are stopped.
