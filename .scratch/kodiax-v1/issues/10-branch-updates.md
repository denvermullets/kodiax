# When and how branches are updated

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 05, 07

## Question

When does Kodiax update a branch, and by merge or by rebase, for single PRs and for Stacks? Cover the config for rebase updates, the effect on approvals and signed commits, CI cost, branches someone is still pushing to, and what we do if GitHub offers no supported way to rebase a Stack.

Added from [the stack prototype](05-drive-a-stack.md): GitHub does offer a way to rebase a Stack, but it is not documented for Stacks. Approvals survive it; verified commit signatures do not. Decide what Kodiax does on repos that require signed commits, after testing one.

Added from [the parity decision](07-parity-boundaries.md): the docs do not say whether Kodiak waits for new checks after an update, or what it does when an update fails or a check never starts. Decide each.

## Answer

Decided with the user on 2026-12-18. Kodiax updates branches with merge commits by default, for single PRs and Stacks alike, and as late as it can.

**When**

1. **Single PRs**: as Kodiak documents. A PR is updated only at the front of the queue and when GitHub requires it to be up to date. `optimistic_updates`, `update.always`, `autoupdate_label`, `ignored_usernames` and the deprecated `update_branch_immediately` change that as documented.
2. **Stacks**: bottom-up, and only the PRs about to land. GitHub rebases the ones above after landing, so updating them first would run their CI twice. With `update.always` or the autoupdate label, update from the bottom up to the highest PR those settings cover, including any PRs below it.

**How**

3. **`update.method`** is a new `.kodiax.toml` key, `"merge"` (default) or `"rebase"`, with the same meaning for single PRs and Stacks. Merge is the default because it rewrites nobody's branch, keeps signatures valid, and works on Stacks. `gh stack` rebases instead.
4. **Signed commits**: merge updates work. With `"rebase"` on a trunk that requires signed commits, Kodiax does not update the PR; it explains the clash and suggests `"merge"`. Rebasing would block the PR until someone re-signs its commits.
5. **Branches still being pushed to**: no quiet period. Every update names the head commit it expects, so a newer push makes the update fail and the PR is evaluated again. After a rebase, the check says local copies need syncing.

**Afterwards**

6. **Checks and approvals**: always wait for required checks on the new commit and confirm approvals again. Results from the old commit never count.
7. **A required check that has not started after 10 minutes**: the PR gives up the front, keeps its labels and names the check. It is eligible again when the check reports or the PR changes.
8. **Failed updates**: conflicts follow [the parity decision](07-parity-boundaries.md) and [the Stack decision](08-stack-merge-semantics.md). Temporary errors are retried three times with increasing delays. Permanent ones, such as a fork that does not allow edits, are not retried: explain, keep the labels, let the queue move on. A Stack that fails partway keeps the PRs already updated and continues from there.

**What the sandbox tests showed**

| | Merge update | Rebase update |
|---|---|---|
| Call for Stacks | GraphQL `updatePullRequestBranch`, `MERGE`, bottom-up | Same, with `REBASE` |
| New commits | `valid` | `unknown_key` |
| Approvals, with stale-approval dismissal on | Kept | Kept |
| Strict trunk | Lands by squash, merge or rebase | Lands by squash, merge or rebase |
| Strict trunk that requires signed commits | Lands by squash or merge | Never lands |

- After a partial landing, GitHub rebased the skipped PR in about 3 seconds, with `valid` signatures. This was tested only with rebase updates.
- Landing by the rebase method left the "Merge branch" commits off the trunk. Landing by the merge method puts them on it.
- GitHub does not document either update method for Stacks, so this part must stay replaceable.
- **Not tested**: updates that change a PR's diff, forks, and trunks that require linear history.

Evidence, in [sandbox/](../sandbox/) with logs in [sandbox/results/](../sandbox/results/): `06-partial`, `07-signed` and `08-merge-approvals`.

## Comments

**2026-12-18: grilling round 1, decided.** The user accepted the recommendations, after confirming that Stacks always rebase.

1. **When single PRs are updated**: as Kodiak documents. Only at the front of the queue and when GitHub requires it, unless `optimistic_updates`, `update.always`, `autoupdate_label` or `ignored_usernames` changes that.
2. **How much of a Stack to rebase**: only the PRs about to land; GitHub rebases the ones above after landing. With `update.always` or the autoupdate label, from the bottom up to the highest PR those settings cover. Subject to a sandbox test that GitHub cleanly rebases a PR Kodiax skipped; if not, rebase the whole Stack.
3. **Merge or rebase**: a new `.kodiax.toml` key, `update.method`, `"merge"` (default) or `"rebase"`, for single PRs only. Stacks always rebase.
4. **Branches still being pushed to**: no quiet period. Every update names the expected head commit, so a newer push makes it fail and the PR is evaluated again. The check on a rebased Stack says local copies need syncing.
5. **After an update**: always wait for required checks on the new commit and confirm approvals again. If a required check has not started after 10 minutes, the PR gives up the front, keeps its labels and names the check. It is eligible again when the check reports or the PR changes. Where it rejoins belongs to the queue model.
6. **Failed updates**: conflicts as already decided. Retry temporary errors three times with increasing delays. Do not retry permanent ones: explain, keep the labels, let the queue move on. A Stack that fails partway keeps the PRs already rebased and continues from there.

Still open: the policy for repos that require signed commits, waiting on a sandbox test.

**2026-12-18: sandbox test of partial rebases and merge updates.** Run on `sandbox/trunk2`, which has no rules. Evidence: [06-partial.mjs](../sandbox/06-partial.mjs) and [its log](../sandbox/results/06-partial.log).

- Rebasing only the bottom two of three PRs and landing the middle one works, by squash and by merge. GitHub rebased the skipped PR about 3 seconds later, with the right files and `valid` signatures. This confirms decision 2 for landing. Until then the skipped PR also listed the changes of the PRs below it.
- **A Stack can also be updated with merge commits.** GraphQL `updatePullRequestBranch` with `MERGE`, bottom-up, gave `valid` commits without rewriting any branch, and the whole Stack landed by squash. So the reason given for decision 3, that GitHub needs linear history, was wrong at least on an unprotected trunk. Reopened with the user.

**2026-12-18: signed-commit sandbox test.** `sandbox/trunk` was strict and required signed commits, with required approvals temporarily at 0. Evidence: [07-signed.mjs](../sandbox/07-signed.mjs) and [its log](../sandbox/results/07-signed.log).

| Stack updated by | Landed by squash | Landed by merge |
|---|---|---|
| Merge commits | Yes | Yes |
| Rebase through the App | No | No |

- Both failures said `Commits must have verified signatures.` and nothing landed. Squashing does not help, because GitHub checks the PR's own commits.
- The rebased PRs stay `BLOCKED` with green checks: their original signed commits have been replaced.
- Merge updates also satisfy the strict "up to date" rule on a Stack.
- Untested: whether approvals survive a merge update of a Stack, and landing a merge-updated Stack by the rebase method.

**2026-12-18: grilling round 2, decided.** The user accepted both recommendations.

7. **Default for Stacks** (replaces the Stack part of decision 3): `update.method` applies to single PRs and Stacks alike. `"merge"` is the default and `"rebase"` the opt-in. Depends on approvals surviving a merge update of a Stack; if they do not, Stacks default to rebase.
8. **Rebase where the trunk requires signed commits**: do not update the PR. Explain the clash on it and suggest `"merge"`. Rebasing would block the PR until someone re-signs its commits, and switching to merge silently would ignore the config.

**2026-12-18: approvals test.** With one required approval and stale-approval dismissal on, approvals survived a merge update of a Stack: GitHub moved them to the new commits. The Stack then landed by the rebase method. This settles decision 7 with merge as the default. Evidence: [08-merge-approvals.mjs](../sandbox/08-merge-approvals.mjs) and [its log](../sandbox/results/08-merge-approvals.log).
