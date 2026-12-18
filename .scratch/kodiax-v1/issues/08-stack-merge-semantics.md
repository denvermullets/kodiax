# How labels and readiness work across a Stack

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 05, 15

## Question

Given that merging a stacked PR merges everything below it, exactly when does Kodiax merge?

Settle: an upper PR labelled while a lower one is not; a ready bottom PR under an unready top; whether the Whole-Stack Label waits for everything or merges from the bottom as PRs become ready; which PR carries it; PRs added after labelling; a blocked, draft or conflicting PR mid-stack; a label removed mid-merge; commit messages and branch deletion per PR.

Added from [the GitHub auto-merge decision](15-value-over-github-auto-merge.md):

- User's decision: a Stack must not merge as a whole while one of its PRs lacks approvals, for example a risk-3 PR.
- User's idea, not settled: a label such as "merge when ready" that lands the ready PRs from the bottom, for example the bottom two, while the ones above wait. Decide whether this is how the Whole-Stack Label behaves or a separate label.
- Some teams list a risk label as an Automerge Label, so a PR can request a merge with nobody choosing to. Merging it would land everything below, including PRs that are unlabelled or carry a blocking label. Decide what the PRs below need.
- The team squashes with the PR title as the commit title. Test whether each PR keeps its own title when a Stack lands through one `merge-async` call, which takes a single `commit_title`.

## Answer

Decided with the user on 2026-12-18. Examples use a Stack of A (bottom), B and C.

**When a PR can land**

1. **Every PR that would land must be requested and ready.** An Automerge Label on C waits until A and B are requested too, by their own Automerge Label or a Whole-Stack Label. This also covers risk labels that act as Automerge Labels. With `require_automerge_label = false`, every PR counts as requested.
2. **Automerge Labels land PRs from the bottom as they become ready.** Kodiax lands the longest run of requested, ready PRs in one merge and does not wait for more. GitHub then rebases the PRs above, so their checks run again. This is the "merge when ready" behaviour, so it needs no label of its own.
3. **A Whole-Stack Label waits until every PR is ready, then lands them together.** Any open PR in the Stack can carry it, with the same meaning, and PRs added later are covered. If PRs also have Automerge Labels, the Whole-Stack Label wins and nothing lands early.
4. **A blocked PR stops itself and everything above it.** That means a draft, a blocking label or title, a conflict, or a closed PR still in the Stack. No merge label overrides it. PRs below can still land on their own Automerge Labels.

**Changes along the way**

5. **Label removal**: Kodiax re-reads the whole Stack just before sending the merge. Removing a needed label after that is too late, and the Decision records it. No documented way to cancel a `merge-async` request was found.
6. **Conflicts**: Kodiax comments on the conflicting PR and removes only that PR's Automerge Label. A Whole-Stack Label stays, and the merge resumes once everything is ready again.

**How PRs land**

7. **Merge methods**: one `merge-async` call takes one method. Under Automerge Labels, each run of same-method PRs lands separately from the bottom. Under a Whole-Stack Label, Kodiax waits and explains the mismatch. `rebase_fast_forward` is reported as unsupported on Native Stacks.
8. **Commit messages**: Kodiax uses one merge when that gives every PR its configured message. Otherwise, under Automerge Labels, it lands PRs one at a time from the bottom, each with its own message. Under a Whole-Stack Label it waits. In both cases it names the GitHub setting that would help, if there is one.
9. **Branch deletion**: with `delete_branch_on_merge`, each landed PR's branch is deleted once no open PR uses it as a base.

**What the commit message test showed** (squash only)

- `commit_title` and `commit_message` apply only to the PR named in the call. The PR below got GitHub's default message.
- So one merge is enough when GitHub's settings already produce the right message for every PR except the top one, which Kodiax can set itself.
- A custom title is used exactly as sent, without the PR number or co-author lines, so Kodiax must add those.
- With the sandbox's "commit or PR title" setting, a one-commit PR used its commit headline and a two-commit PR used its PR title. A team wanting PR titles throughout needs GitHub's squash title setting to be "PR title". That setting itself was not tested.
- The App can read these settings through REST and GraphQL.

Evidence: [05-titles.mjs](../sandbox/05-titles.mjs) and [its log](../sandbox/results/05-titles.log). The log's first run and two later attempts stopped because approvals were missing.

## Comments

**2026-12-18: grilling round 1, decided.** The user accepted all six recommendations.

1. An Automerge Label on an upper PR waits until every PR below has also been requested, by its own label or a Whole-Stack Label. With `require_automerge_label = false`, every PR counts as requested.
2. The Whole-Stack Label waits until the whole Stack is ready, then lands it together. No separate "merge when ready" label: an Automerge Label on each PR already lands ready PRs from the bottom.
3. Any open PR in the Stack can carry the Whole-Stack Label, with the same meaning.
4. PRs added after labelling are covered.
5. A draft, blocked, conflicting or closed PR stops itself and everything above it, but not PRs below that have their own Automerge Label.
6. Kodiax re-reads the Stack just before sending the merge. A label removed after that is too late, and the Decision records it.

Next round: mixed labels on one Stack, what a conflict does to labels, differing merge methods, commit messages, branch deletion.

Found in the [existing merge log](../sandbox/results/02-merge.log): one `merge-async` call without `commit_title` gives each PR its own squash commit and title, taken from the commit headline rather than the PR title. Still untested: what passing `commit_title` does to a Stack. That test writes to GitHub and needs the user's permission.

**2026-12-18: grilling round 2, decided.** The user accepted all five recommendations.

7. If a Stack has a Whole-Stack Label and some PRs also have Automerge Labels, the Whole-Stack Label wins and nothing lands early.
8. Without one, Kodiax lands the longest run of ready PRs from the bottom in one merge, without waiting for more to become ready.
9. A conflict gets a comment on the conflicting PR and removes only that PR's Automerge Label. A Whole-Stack Label stays, and the merge resumes once everything is ready again.
10. PRs with different merge methods land as separate same-method runs under Automerge Labels. Under a Whole-Stack Label, Kodiax waits and explains. `rebase_fast_forward` is reported as unsupported on Native Stacks.
11. With `delete_branch_on_merge`, each landed PR's branch is deleted once no open PR uses it as a base.

**2026-12-18: grilling round 3, decided.** The user accepted the recommendation, to be checked against the `commit_title` test.

12. One merge is used when GitHub's repo settings already give each PR its configured commit message. Otherwise, PRs with Automerge Labels land one at a time from the bottom, each with its own message, and Kodiax names the GitHub setting that would avoid this. Under a Whole-Stack Label, Kodiax waits and names that setting instead. The App can read these settings through REST and GraphQL.

The test ran later that day and fits this decision; see the Answer.
