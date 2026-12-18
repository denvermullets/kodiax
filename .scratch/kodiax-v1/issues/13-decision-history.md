# What a Decision records and how it is shown

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 07, 08

## Question

What does Kodiax store for each Decision, for how long, and how does it answer "why is this stuck" on GitHub before a web UI exists? Cover the check's name and content, Stack-wide explanations, when a comment is justified, stuck alerts, and what the v2 UI will need.

Added from [the Stack label decision](08-stack-merge-semantics.md):

- Decisions must be able to say which other PR in the Stack is being waited on, which GitHub setting prevents a single merge, and that a label was removed after the merge was sent.

Added from [the parity decision](07-parity-boundaries.md): cover whether drafts get a message. Also, branch protection may require Kodiak's own check by name, which would block every PR after cutover unless that rule is changed. Find out whether any repo does this.

Added from [the config decision](06-config-resolution.md):

- The check shows which config file was used, configuration errors, and warnings about unknown keys.

Added from [the branch update decision](10-branch-updates.md), the check must explain: a required check that never started, an update that cannot succeed, `update.method = "rebase"` on a trunk that requires signed commits, and that a rebased branch needs syncing locally.

Added from [the queue decision](09-queue-model.md): the check must explain the Queue: what an entry is waiting behind, why it went to the back, which checks hit the time limit, when a Stack is landing in steps, and when merges outside Kodiax keep restarting it.

Added from [the rules decision](11-merge-and-label-rules.md): `kodiax/merge-rules` is a separate check from the one this ticket names. Decisions must record which Merge Rules matched, what each was missing, and anything Kodiax could not read. Settle how the two checks avoid repeating each other.

Added from [the Inferred Stack decision](12-inferred-stacks.md): the check must explain an unlinked chain and its two fixes, a refused promotion, a chain someone unstacked, and a PR whose base has already merged. It must also say when Kodiax linked the PRs, which gets no comment.

## Answer

Decided with the user on 2026-12-18. A check named `kodiax` answers "why is this stuck" on GitHub, and every Decision is stored for 12 months so v2 has data.

**The `kodiax` check**

1. **Where**: every open PR where a config applies, requested or not, drafts included. Repos with no config get nothing.
2. **State**:

| State | Meaning |
|---|---|
| Running | In the Queue or merging |
| Neutral | Not requested, waiting on something outside the Queue, or closed without merging |
| Failed | Kodiax cannot work, such as an invalid config or unsupported setting |
| Success | Merged, by Kodiax or anyone else |

3. **Title**: the one thing that matters most and who must act, such as "Waiting for 1 approval".
4. **Body, in order**: every blocker with its fix and how long the PR has been waiting; Queue position; Stack table; warnings; the config file used; recent activity.
5. **Unrequested PRs**: the check says "Not requested", how to request a merge, and any blockers. Running checks are not listed as blockers until the PR is requested.
6. **Stack table**: the same on every PR, bottom to top, with the current PR marked: whether each PR is requested, whether it is ready, and its main blocker. One sentence above it says what lands next and what is holding it. When one PR changes, only checks whose text differs are refreshed.
7. **Recent activity**: the last 10 Decisions on the PR, including those from earlier commits, because a check belongs to one commit.
8. **Beside `kodiax/merge-rules`**: `kodiax` names each unmet Merge Rule in one line and points there for the detail. Config errors appear in full on `kodiax`, and `kodiax/merge-rules` points back.
9. **Never required**: requiring `kodiax` in GitHub could deadlock, so Kodiax detects that and says so. Only `kodiax/merge-rules` is meant to be required. Kodiax does not imitate Kodiak's check name, so each repo's cutover includes removing any required Kodiak check.

**Comments and alerts**

10. **Comments**: only for a conflict, or when Kodiax adds `kodiax:disabled` after a server error. One per event.
11. **Stuck alerts**: none in v1. The check shows when the current wait began, and v2 can build alerts from the stored time.

**What a Decision is**

12. **One per PR.** Decisions from the same evaluation of a Stack share an identifier, and each names the PR it waits on.
13. **Recorded** when the conclusion or its reasons change, and for every action Kodiax takes. Repeats only refresh a "last checked" time. A Queue position change updates the check but is not a Decision.
14. **Final Decision**: a merge or closure outside Kodiax is recorded with who did it, as far as GitHub reports it.
15. **Stored**: PR, head commit, time, trigger, and when the current wait began; the conclusion and every reason as a fixed code plus details; the facts relied on (labels, approvals, check results, config file and version, matched Merge Rules and what each lacked, anything unreadable); any action and GitHub's response. No code, diffs or PR descriptions.
16. **Kept** for 12 months, as a server-wide setting, even if Kodiax is uninstalled from the repo.
17. **Access**: in v1 only people who run Kodiax can query the history; others see the check, which GitHub limits to people with access to the repo. v2 must apply the same repo access.

**Reasons that need a code**: every case listed in the Question above, plus each blocker and intentional difference in the linked tickets. The spec turns these into the full list.

**Needed from GitHub**: the App needs Checks write. The sandbox App has only read, so publishing a check has not been tested.

**Not checked**: whether any company repo requires Kodiak's check. The user named none.

## Comments

**2026-12-18: grilling round 1, decided.** The user accepted all ten recommendations.

1. **Main check**: named `kodiax`, on every open PR where a config applies, requested or not, drafts included. Repos with no config get nothing.
2. **State**: running only while in the Queue or merging; neutral when not requested or waiting on something outside the Queue; failed only when Kodiax cannot work, such as an invalid config or unsupported setting; success once merged.
3. **Required checks**: Kodiax never imitates Kodiak's check name. The cutover checklist for each repo includes removing any required Kodiak check. `kodiax` must never be required, since it could deadlock; if it is, Kodiax detects that and says so. Only `kodiax/merge-rules` is meant to be required. The user named no repo that requires Kodiak's check; this was not checked.
4. **Content**: the title gives the one thing that matters most and who must act. The body lists every blocker with its fix, then Queue position, Stack table, warnings, and the config file used.
5. **Two checks**: `kodiax` names each unmet Merge Rule in one line and points to `kodiax/merge-rules` for the detail. Config errors appear in full on `kodiax`, and `kodiax/merge-rules` points back.
6. **Comments**: only for a conflict, or when Kodiax adds `kodiax:disabled` after a server error. One per event.
7. **Unit**: one Decision per PR. Decisions from the same evaluation of a Stack share an identifier, and each names the PR it waits on.
8. **When recorded**: when the conclusion or its reasons change, and for every action Kodiax takes. Repeats only refresh a "last checked" time. A Queue position change updates the check but is not a Decision.
9. **Stored**: PR, head commit, time, trigger; the conclusion and every reason as a fixed code plus details; the facts relied on (labels, approvals, check results, config file and version, matched Merge Rules, anything unreadable); any action and GitHub's response. No code, diffs or PR descriptions.
10. **Retention**: 12 months, as a server-wide setting.

**2026-12-18: grilling round 2, decided.** The user accepted all six recommendations, questions 11 to 16: stuck alerts, the Stack table, recent activity, unrequested PRs, merges outside Kodiax, and access to the history. The Answer holds the detail.
