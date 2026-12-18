# Kodiax v1

Status: ready-for-agent

Vocabulary follows the [glossary](../../GLOSSARY.md). Decisions come from the [map](map.md) and its tickets, linked as "T07" and so on. Where this spec and a ticket differ, the ticket wins, except for the points under [Gaps filled by this spec](#gaps-filled-by-this-spec).

**Do not open Kodiak's source or tests** ([ADR 0001](../../docs/adr/0001-clean-rebuild-of-kodiak.md)). Its public documentation is fine.

## Problem Statement

Our repositories use Kodiak to update, approve and merge pull requests. It does not handle stacked pull requests: GitHub requires a different merge call for them and refuses the usual branch update. People therefore update and merge Stacks by hand, one step at a time.

Three other things get in the way:

- When a pull request does not merge, it is hard to find out why, or who needs to act.
- Kodiak updates branches only with merge commits.
- A team cannot say "changes under this path need that team's approval before they merge automatically".

Replacing Kodiak must not mean rewriting every repository's configuration or changing the labels people use.

## Solution

Kodiax is a self-hosted GitHub App for internal use. A repository uninstalls Kodiak, installs Kodiax, and carries on with the same Kodiak Config and labels. Kodiax makes the same merge, update and approve decisions, apart from a short published list of intentional differences.

It adds:

- **Stacks.** Automerge Labels land ready pull requests from the bottom of a Stack. One Whole-Stack Label lands the entire Stack together once all of it is ready. Kodiax keeps the Stack up to date itself.
- **Explanations.** A `kodiax` check on every open pull request says what is blocking it, who must act, its place in the Queue, and what Kodiax did recently.
- **Merge Rules.** A repository can require extra approvals, checks or labels depending on author, team, paths, labels, target branch or being in a Stack.
- **Rebase updates**, as an opt-in.

When Kodiax cannot tell what is true, it does not merge.

## User Stories

### Moving from Kodiak

1. As a repo admin, I want Kodiax to read my Kodiak Config unedited, so that switching takes no configuration work.
2. As a repo admin, I want deprecated Kodiak keys to keep working, so that an old config does not silently lose its protections.
3. As a repo admin, I want to paste my Kodiak Config into `.kodiax.toml` and add to it, so that I can adopt new features gradually.
4. As a repo admin, I want a read-only report on my repo before cutover, so that I know what Kodiax would do with each open pull request.
5. As a repo admin, I want that report to list config problems, intentional differences that affect me, required Kodiak checks and merge queue use, so that I can fix them first.
6. As a repo admin, I want Queues rebuilt from open pull requests at cutover, so that nobody has to relabel anything.
7. As a repo admin, I want to return to Kodiak by swapping the installed App, so that a bad cutover is easy to undo.
8. As an engineer, I want my usual labels to mean the same thing, so that my habits still work.
9. As a team lead, I want our risk labels to approve and request merges as they do today, so that our review policy is unchanged.

### Configuration

10. As a repo admin, I want exactly one config file to apply, so that I can explain every merge from one place.
11. As a repo admin, I want the check to name the file it used, so that I am not editing the wrong one.
12. As an org admin, I want an Org Config for repos without their own, so that small repos need no setup.
13. As an engineer, I want config errors shown on my pull request, so that I know why nothing is merging.
14. As an engineer, I want a pull request that would break the config to be held, so that automation is not broken for everyone.
15. As a repo admin, I want an unknown key in `.kodiax.toml` rejected with the closest match, so that typos are caught.
16. As a repo admin, I want an unknown key in a Kodiak Config to be only a warning, so that an existing file keeps working.
17. As a repo admin, I want config changes to apply only after landing, so that a pull request cannot loosen its own rules.
18. As an engineer in a repo with no config, I want Kodiax to stay silent, so that it adds no noise.

### Merging one pull request

19. As an engineer, I want to label a pull request and have it merge when ready, so that I can move on.
20. As an engineer, I want GitHub's own protections always respected, so that Kodiax can never merge what I could not.
21. As an engineer, I want to pick the merge method with a label, so that I can make an exception for one pull request.
22. As an engineer, I want the configured commit message used, so that the trunk's history stays readable.
23. As an engineer, I want my branch deleted after merging where configured, so that old branches do not build up.
24. As an engineer, I want drafts, blocking labels and blocking titles to prevent a merge, so that unfinished work stays out.
25. As an engineer, I want a comment when my pull request conflicts, so that I know to fix it.
26. As an engineer, I want `risk-0` to survive a conflict, so that the risk record stays and the pull request merges once fixed.
27. As an engineer, I want to add a Disabled Label, so that Kodiax leaves a pull request alone.
28. As a repo admin, I want allowed dependency bumps merged automatically, so that routine updates need no attention.
29. As a repo admin, I want grouped dependency updates merged only if every bump is allowed, so that a major bump cannot hide in a group.
30. As a repo admin, I want matching pull requests approved automatically, and again if the approval is dismissed, so that low-risk changes flow.
31. As a repo admin, I want Kodiax to update without merging, so that I can use it only to keep branches fresh.

### Branch updates

32. As an engineer, I want branches updated as late as possible, so that CI is not wasted.
33. As an engineer, I want merge updates by default, so that my local branch is not rewritten.
34. As a repo admin, I want to choose rebase updates, so that branches stay linear.
35. As a repo admin whose trunk requires signed commits, I want Kodiax to refuse a rebase update and explain, so that it never strands a pull request.
36. As an engineer still pushing, I want Kodiax never to overwrite newer commits, so that I do not lose work.
37. As an engineer, I want required checks to pass on the updated commit, so that old results never allow a merge.
38. As an engineer, I want a pull request that cannot be updated to step aside, so that it does not hold up others.

### Stacks

39. As an engineer with a Stack, I want ready pull requests with Automerge Labels to land from the bottom, so that finished work is not held back.
40. As an engineer with a Stack, I want one Whole-Stack Label to land everything together, so that a change that only makes sense whole lands whole.
41. As an engineer, I want to put that label on any pull request in the Stack, so that I need not find a special one.
42. As an engineer, I want pull requests added later to be covered by it, so that I can keep building.
43. As a reviewer, I want a Stack held while any pull request that would land is unapproved, so that nothing lands unreviewed because of one above it.
44. As an engineer, I want an upper label to wait until those below are requested, so that I cannot land someone else's work by accident.
45. As an engineer, I want a blocked pull request to stop only itself and those above, so that ready ones below still land.
46. As an engineer, I want Kodiax to bring the Stack up to date, so that nobody has to press "Rebase stack".
47. As an engineer, I want each pull request to keep its own commit message, so that history shows separate changes.
48. As an engineer, I want to know which GitHub setting forces a Stack to land in steps, so that an admin can change it.
49. As an engineer who made a chain with plain `gh pr create --base`, I want the Whole-Stack Label to link it for me, so that it works like any Stack.
50. As an engineer, I want an unlinked chain explained with its fixes, so that I know why an upper pull request is waiting.
51. As an engineer, I want a deliberate unstack respected, so that Kodiax does not undo it.
52. As an engineer, I want a chain Kodiax cannot link to be left alone with a reason, so that it is never half changed.

### Queue

53. As an engineer, I want pull requests merged in the order they became eligible, so that the Queue is fair.
54. As an engineer, I want a separate Queue per target branch, so that release branches do not wait for the trunk.
55. As an engineer, I want to see what I am waiting behind, so that I can plan.
56. As an engineer with an urgent fix, I want a priority label to take the Front, so that the fix lands first.
57. As an engineer who was interrupted by a priority entry, I want to stay next in line, so that I lose little time.
58. As an engineer, I want entries not to wait for each other where the trunk does not require up-to-date branches, so that merges are quick.
59. As an engineer, I want stuck CI to give up the Front, so that one hung job does not stop the team.
60. As an engineer, I want merges outside Kodiax not to cost me my place, so that I am not punished for others' actions.
61. As an engineer, I want a Stack to take one place, so that Stacks and single pull requests share the Queue fairly.

### Merge Rules

62. As a team lead, I want changes under certain paths to need my team's approval, so that owners review them.
63. As a team lead, I want certain authors or teams to need an extra approval, so that new contributors get more review.
64. As a team lead, I want certain labels to need more approvals, so that high-risk changes are checked properly.
65. As a team lead, I want exclusions, so that docs or bots do not trigger a rule.
66. As an engineer, I want an unmet rule named along with what is missing, so that I know whom to ask.
67. As a repo admin, I want a `kodiax/merge-rules` check I can require, so that GitHub's merge button cannot skip the rules.
68. As a repo admin, I want that check to appear even with no rules, so that deleting the last one does not block everyone.
69. As a security-minded admin, I want rules only to add requirements, so that no config can weaken GitHub's protections.
70. As an engineer, I want Kodiax to hold a pull request when it cannot read a team or file list, so that uncertainty never lets a merge through.

### Explanations and history

71. As an engineer, I want the check's title to give the most important blocker and who must act, so that I can tell at a glance.
72. As an engineer, I want every blocker listed with its fix, so that I do not discover them one by one.
73. As an engineer, I want to see when the current wait began, so that I know whether something is stuck.
74. As an engineer, I want the same Stack table on every pull request in a Stack, so that I can start from any of them.
75. As an engineer, I want recent activity shown, so that I can see what Kodiax did and when.
76. As an engineer, I want unrequested pull requests to say how to request a merge, so that new joiners can learn it.
77. As an engineer, I want comments only for conflicts and disabling, so that I am not spammed.
78. As an operator, I want Decisions kept for 12 months, so that I can investigate a surprising merge.
79. As an operator, I want outside merges and closures recorded, so that history has no unexplained gaps.

### Running Kodiax

80. As an operator, I want one application and one database, so that it runs on a laptop.
81. As an operator, I want restarts and overlapping deploys to be safe, so that I can deploy at any time.
82. As an operator, I want missed webhooks found by a sweep, so that nothing stays stuck after an outage.
83. As an operator, I want an unknown merge never sent again, so that nothing merges twice.
84. As an operator, I want outages not to use up time limits, so that a sleeping laptop does not reorder Queues.
85. As an operator, I want Queues rebuilt from GitHub if the database is lost, so that recovery needs no manual work.
86. As an operator, I want a bug affecting one pull request to leave the others moving, so that the damage is contained.
87. As an operator, I want missing permissions logged by name, so that I can fix them.
88. As an operator, I want stopping the server to stop all merging, so that there is one obvious emergency stop.

## Implementation Decisions

### Runtime ([T14](issues/14-runtime-architecture.md), [ADR 0002](../../docs/adr/0002-state-lives-in-postgres.md))

- One Elixir application with Phoenix as a JSON-only backend: a webhook endpoint and a health endpoint. No LiveView, templates or assets.
- Postgres is the only store. Oban runs the jobs. Memory holds only caches that can be lost. No Redis, broker or clustering.
- One running copy, safe when two overlap during a deploy.
- Commit IDs may be 40 or 64 characters long.

### Modules

| Module | Responsibility |
|---|---|
| Decision function | Pure. Takes a snapshot of facts (PR, Stack, checks, config, Queue, current time) and returns a conclusion, reasons and the next action. No network, database or clock access |
| GitHub module | Makes every GitHub call, in Kodiax's terms. Hides which call merges or updates a branch, so the undocumented Stack update stays replaceable. Has a real and an in-memory implementation |
| Config reader | Finds the one file that applies, parses it, and returns a config or errors, plus warnings |
| Snapshot builder | Reads current state through the GitHub module and Postgres |
| Queue | Stores Queue Entries, eligible times, the Front and its fixed set of PRs, and deadlines |
| Action runner | Records an action, sends it, and settles the result |
| Intake and sweep | Turns webhooks and scheduled sweeps into evaluations |
| Check publisher | Renders the two checks from Decisions and publishes changed text |
| Report command | Runs the same reader and decision function over a repo without writing to GitHub |

### Config files ([T06](issues/06-config-resolution.md))

- First match wins, with no overlay: `.kodiax.toml`, then the repo's Kodiak Config, then the Org Config, then nothing. With nothing, Kodiax does nothing and posts nothing. An unreadable `.github` repo counts as no Org Config.
- The Org Config uses the same lookup in the org's `.github` repo, on its default branch, with Kodiax installed there.
- Either name may sit in the repo root or `.github/`. Two differing copies of the same name are a configuration error naming both. Identical copies are fine.
- Config is read from the PR's base branch. For a Stack, the trunk's config applies to every PR in it.
- `.kodiax.toml` accepts every Kodiak key plus Kodiax's own, and needs `version = 1`.
- Unknown keys are a warning in a Kodiak Config and an error with a suggestion in `.kodiax.toml`. Kodiax-only keys in a Kodiak Config count as unknown.
- An invalid config stops merging, updating and approving for the PRs it covers. There is no fallback to another file or an earlier version.
- A PR that changes the config is checked against the proposed file and held if the result would be invalid. A person can still merge it.

Kodiax-only keys:

| Key | Default | Meaning |
|---|---|---|
| `update.method` | `"merge"` | `"merge"` or `"rebase"`, for single PRs and Stacks |
| `merge.whole_stack_label` | `"automerge-stack"` | The Whole-Stack Label |
| `merge.checks_timeout_minutes` | `60` | Time limit per CI run at the Front |
| `[[merge_rules]]` | none | See Merge Rules |
| `[[label_rules]]` | none | Reserved. An error saying it is not built yet |

### Parity ([T07](issues/07-parity-boundaries.md), [T02](issues/02-kodiak-documented-behaviour.md))

Every key in the [parity matrix](research/kodiak-documented-behaviour.md) is supported, deprecated names included. The matrix gives types, defaults and effects.

**Intentional differences**

| Area | Kodiax v1 |
|---|---|
| Branch protection | Required, as in Kodiak, but rulesets also count. For a Stack, the trunk's protection counts |
| Conflict | Removes every Automerge Label except those also in `auto_approve_labels`. One comment per conflict. In a Stack, only the conflicting PR is affected |
| Server error during a merge | Checks whether the PR merged before adding `kodiax:disabled`. Also respects `kodiak:disabled` |
| `rebase_fast_forward` | Unsupported on Native Stacks |
| GitHub merge queue | Does nothing on branches that require it, and says so |
| Queue order on trunks that are not strict | Each entry lands as soon as it is ready |

**Readings where Kodiak's documentation is unclear**

1. **Readiness**: GitHub's rules are the minimum and config only adds to them. Bypass rights are never used. Skipped checks pass. Neutral ones pass unless `block_on_neutral_required_check_runs` is set.
2. **`dont_wait_on_status_checks`**: a listed check that GitHub requires still blocks until it passes. An optional one never blocks, even if it fails.
3. **`block_on_reviews_requested`**: wait while GitHub lists any outstanding review request.
4. **Conflicts with `require_automerge_label = false` or `notify_on_conflict = false`**: no label change or comment, only the check. Merging resumes once fixed.
5. **Automatic approval**: approve any matching PR except drafts, and again whenever the approval is dismissed, including after a push. In a Stack, only the PR that itself matches is approved.
6. **Merge method**: if unset, the first of merge, squash and rebase that the repo allows, checked again at merge time.
7. **Merge method labels**: any spacing and either quote style. They override the config. If labels disagree or the repo disallows the method, wait and explain.
8. **Dependency PRs**: Dependabot and Renovate formats. Every bump in a group must be allowed. An unreadable version means this setting does not request a merge.
9. **Commit messages**: the number is added as `Title (#123)`. HTML comments are stripped after the body is cut. `pull_request` is accepted as well as `pull_request_body`.
10. **Matching**: usernames match the PR's author, ignoring case and any `[bot]` suffix. Labels ignore case. Title patterns match anywhere and ignore case; `^` still anchors to the start.
11. **Old and new key names together**: both apply.
12. **Target branches**: any protected branch, including by wildcard.
13. **Disabled Label**: fixed name. Removing it triggers a completely fresh evaluation.

The choices under Config files are also Kodiax's own readings and belong to the parity list.

### What requests a merge ([T15](issues/15-value-over-github-auto-merge.md))

- Only Kodiax's labels and config. Who added a label does not matter. GitHub's auto-merge button is not a request.
- Kodiax always performs the final merge itself. It never turns GitHub's auto-merge on or off. If GitHub merges first, the Decision records that.

### Stacks ([T08](issues/08-stack-merge-semantics.md), [T05](issues/05-drive-a-stack.md))

- **Readiness covers every PR that would land.** Each must be requested and ready. An upper PR that GitHub shows as clean proves nothing about those below it.
- **Automerge Labels** land the longest run of requested, ready PRs from the bottom, without waiting for more.
- **A Whole-Stack Label**, on any open PR in the Stack, waits until every PR is ready and lands them together. It covers later additions and overrides Automerge Labels.
- **A blocked PR** stops itself and everything above it: a draft, blocking label or title, Disabled Label, conflict, or a closed PR still in the Stack.
- **Last look**: the whole Stack is read again just before the merge is sent. A label removed after that is too late, and the Decision records it.
- **Conflicts** get a comment on the conflicting PR and lose only that PR's Automerge Label. A Whole-Stack Label stays.
- **Merge methods**: one merge takes one method. Under Automerge Labels, each same-method run lands separately from the bottom. Under a Whole-Stack Label, wait and explain.
- **Commit messages**: in one merge, a custom message reaches only the named PR; those below get GitHub's default. Use one merge when that still gives every PR its configured message. Otherwise land one at a time under Automerge Labels, or wait under a Whole-Stack Label. Either way, name the GitHub setting that would help. Kodiax adds the PR number and co-author lines itself, because a custom title is used exactly as sent.
- **Branch deletion** waits until no open PR uses the branch as a base.
- **Merging** uses GitHub's asynchronous merge call and polls for the result. The call accepts merges that cannot succeed, so acceptance means nothing.

### Inferred Stacks ([T12](issues/12-inferred-stacks.md))

- Supported only through Promotion. Only a Whole-Stack Label on any PR in the chain triggers it, as soon as the label is added. It covers every open PR from the trunk to the top.
- Promote nothing, and explain on the labelled PR, if the chain splits, a PR comes from a fork, the bottom PR does not target a protected branch, a PR has a Disabled Label, or GitHub refuses.
- An unlinked PR on top of a Native Stack with a Whole-Stack Label is added to it, with the same refusals. If it cannot be added, the whole Stack waits. Without that label, its check only says it is not linked.
- Kodiax never unstacks. The PRs and label event behind each Promotion are stored. If someone unstacks them while that label is on, Kodiax waits. A newer label event allows one new Promotion. A failed Promotion that created no Stack does not count.
- Without a Whole-Stack Label, a requested upper PR waits and the check gives two fixes: link the chain on GitHub, or add the label. A requested bottom PR merges as a single PR, and its branch stays while another PR uses it as a base. Kodiax does not retarget the PR above; its check says the base has merged.

### Branch updates ([T10](issues/10-branch-updates.md))

- **Single PRs** are updated at the Front, when GitHub requires it, unless the documented update settings say otherwise.
- **Stacks** are updated bottom-up, waiting for each new head, and only for the PRs about to land. With `update.always` or the autoupdate label, go up to the highest PR those settings cover, including those below it.
- **Every update names the head commit it expects.** If someone has pushed since, it fails and the PR is evaluated again.
- `"rebase"` on a trunk that requires signed commits: do not update; explain, and suggest `"merge"`. After a rebase, the check says local copies need syncing.
- **After an update**, wait for required checks on the new commit and confirm approvals again.
- **A required check not started after 10 minutes**: the PR gives up the Front, keeps its labels and names the check. It becomes eligible again when the check reports or the PR changes.
- **Failures**: retry temporary errors three times with increasing delays. Do not retry permanent ones, such as a fork that does not allow edits; explain and let the Queue move on. A partly updated Stack continues from where it stopped.
- Do not rely on GitHub's "viewer can update branch" field. It was false on PRs the App then updated.

### Queue ([T09](issues/09-queue-model.md), [T17](issues/17-queue-throughput.md))

"Strict" means GitHub requires a PR to be up to date with the trunk before merging.

- **Scope**: one Queue per repo and target branch. A single PR or a Stack takes one Queue Entry. A Stack's entry covers the PRs that would land next.
- **Joining**: once requested, with only running required checks or a branch update left. Under a Whole-Stack Label, every PR must meet that bar.
- **Order**: by stored eligible time. If that is lost, or at cutover, by label time, then PR number.
- **The Front**: on a strict trunk it holds everyone else while its checks run. Otherwise each entry lands when ready.
- **`prioritize_ready_to_merge`** lets an entry that needs no update pass ordinary entries, never priority ones.
- **Priority label**: takes the Front unless a merge has been sent. The interrupted entry stays next. Priority entries follow normal order among themselves. In a Stack it counts only on a PR about to land, or on any PR under a Whole-Stack Label.
- **Trunk moved from outside**: the entry keeps the Front, updates and tries again, with no retry limit and a fresh time limit. If this keeps happening, the check says why.
- **Time limit**: 60 minutes per CI run by default, then to the back. With nothing else waiting, it stays.
- **Stacks landing in steps** keep the Front until every PR that was ready on arrival has landed. PRs ready later form a new entry. Under a Whole-Stack Label, an added PR makes the entry leave until every PR is ready.
- **Partial failure**: under Automerge Labels, PRs below the failure land and the rest drop out. Under a Whole-Stack Label, nothing lands and the entry drops out.
- **Rejoining** is at the back with a new eligible time, except after a priority interruption.
- **Pushes**: a waiting entry keeps its place if still eligible. At the Front, a push sends it to the back. Kodiax's own updates do not count.

### Merge Rules ([T11](issues/11-merge-and-label-rules.md))

The agreed shape:

```toml
[[merge_rules]]
name = "Payments changes need the payments team"
if.paths = ["lib/payments/**", "!lib/payments/docs/**"]
unless.authors = ["dependabot"]
require.approvals_from_teams = ["payments"]
```

- **`if`**: `authors`, `author_teams`, `paths`, `labels`, `target_branches`, `in_stack`. All must match; a list means any of them. No `if` means every PR.
- **`unless`**: the same except `paths`. Any match skips the rule. `!` in `if.paths` ignores individual files.
- **`require`**: `approvals`, `approvals_from_teams`, `approvals_from_users`, `checks`, `labels`, `no_labels`. At least one is needed. A list of teams or users needs one approval from any of them.
- **`name`** is required and unique. Every matching rule applies, and one approval can count towards several.
- **Approvals that count** are from people with write access, by each person's latest review. Bots, Kodiax included, do not count. `approvals` is a total, not an extra. Approvals from before the latest push count unless GitHub dismissed them.
- **Uncertainty holds the PR.** An unreadable condition counts as matching unless another condition already rules the rule out. A renamed file counts under both paths.
- **Stacks**: each PR is judged on its own facts. An unmet rule makes that PR not ready.
- **Named checks** are treated like GitHub's required checks, including both time limits.

### Checks on GitHub ([T13](issues/13-decision-history.md))

**`kodiax`**, on every open PR where a config applies, drafts included:

| State | Meaning |
|---|---|
| Running | In the Queue or merging |
| Neutral | Not requested, waiting on something outside the Queue, or closed without merging |
| Failed | Kodiax cannot work, such as an invalid config, unsupported setting or internal error |
| Success | Merged, by anyone |

- The title gives the most important blocker and who must act. The body gives, in order: every blocker with its fix and how long the PR has waited; Queue position; Stack table; warnings; the config file used; the last 10 Decisions on the PR, across commits.
- The Stack table is the same on every PR, with the current one marked, under one sentence saying what lands next and what holds it.
- Unrequested PRs say how to request a merge. Running checks are not blockers until then.
- Times read "waiting since 14:05", so they need no refresh. Publish only when the text changes.
- It must never be required in GitHub. Kodiax detects that and says so.

**`kodiax/merge-rules`** covers only Merge Rules, on every PR where a `.kodiax.toml` applies, even with no rules:

- It passes when nothing is unmet, stays pending while a rule is unmet, and fails only for a broken config or unreadable team.
- It keeps updating on drafts and PRs with a Disabled Label, so people can still merge by hand.
- `kodiax` gives each unmet rule one line and points to it for detail. Config errors appear in full on `kodiax`.

**Comments** are only for a conflict or when Kodiax adds `kodiax:disabled`, one per event.

### Decisions ([T13](issues/13-decision-history.md))

- One per PR, recorded when the conclusion or reasons change, and for every action. Repeats only refresh a "last checked" time. A Queue position change is not a Decision.
- Decisions from one evaluation of a Stack share an identifier, and each names the PR it waits on.
- Stored: PR, head commit, time, trigger and when the wait began; the conclusion; every reason as a fixed code plus details; the facts relied on; any action and GitHub's response. Never code, diffs or PR descriptions.
- Merges and closures outside Kodiax get a final Decision naming who did it, as far as GitHub reports it.
- Kept for 12 months, as a server-wide setting. An open PR always keeps its latest Decision. Only operators can query the history in v1.

Every reason has a stable code. The initial list, by area:

| Area | Reasons |
|---|---|
| Request | not requested; merging turned off by `do_not_merge`; dependency version unreadable or not allowed |
| Pull request | draft; closed; blocking label; blocking title; Disabled Label; conflict; outstanding review request |
| GitHub's rules | approvals missing; changes requested; required check failed, running or missing; conversations unresolved; branch out of date; other GitHub rule; target branch not protected; merge queue required |
| Config | invalid config; differing copies; unknown key; proposed config invalid; method not allowed; method labels disagree; `kodiax` is required |
| Updates | update pending; check never started; update failed for good; rebase clashes with signed commits; local copy needs syncing |
| Stack | waiting on another PR (named); PR below not requested; methods differ; landing in steps (setting named); `rebase_fast_forward` unsupported; label removed after the merge was sent |
| Inferred Stack | unlinked chain; Promotion done; Promotion refused; unstacked by a person; base already merged |
| Merge Rules | rule unmet (named, with what is missing); team unreadable; file list incomplete |
| Queue | waiting behind others; interrupted by priority; pushed to at the Front; time limit reached; restarted by outside merges |
| Outcome | merged by Kodiax; merged or closed outside Kodiax; merge refused by GitHub; merge result unknown; permission missing; internal error |

### Noticing changes ([T14](issues/14-runtime-architecture.md))

- **Intake**: check the signature, save the delivery and its job in one transaction, then reply. Ignore a repeated delivery ID already saved. If saving fails, return an error.
- **Webhooks are hints.** Every evaluation reads current state from GitHub. Several webhooks for one PR within a few seconds become one evaluation.

| Change | Evaluates |
|---|---|
| PR opened, reopened, edited, pushed to, labelled, unlabelled, moved in or out of draft, stacked or closed | That PR and its Stack |
| Review submitted, edited or dismissed; thread resolved or reopened | That PR and its Stack |
| Check or commit status changed, except Kodiax's own checks | Open PRs with that head commit |
| Push to a target branch | Its Front, and requested PRs targeting it |
| Branch protection or ruleset changed | Open PRs targeting affected branches |
| Config file changed | Every open PR reading config from that branch; for an Org Config, every repo using it |
| App installed, or repos added | Everything open in those repos |

- **Sweep**: on startup and every 15 minutes, compare all open PRs with Postgres and evaluate any that differ. Every minute, check each Front. GitHub sends nothing when a Stack is dissolved, so the sweep must notice.
- **Team membership** is cached for an hour, cleared by webhooks, and always read again just before merging where a matching rule depends on it.
- **Job priorities**: merges, updates and Front checks have their own job queue. Each repo runs only a few ordinary evaluations at once. Evaluations of the same PR or Stack never overlap.
- **Pruning**: daily, in small batches. Raw deliveries go after 7 days.

### Acting and recovering ([T18](issues/18-failure-and-recovery.md))

- Merges, updates and Promotions are recorded before they are sent. A database constraint allows one unfinished merge per Queue. After a crash, ask GitHub what happened before doing anything else in that Queue.
- **Unknown merge result**: never send it again. Merged or failed settles at once. `pending` keeps the Queue blocked. If GitHub has no record and the PR is still open after 10 minutes of GitHub being readable, add `kodiax:disabled`, comment and release the Queue.
- **GitHub unreachable or Kodiax off**: do nothing, then run the startup sweep. Queue order is kept and both time limits restart from zero.
- **Rate limited**: wait as long as GitHub says.
- **Internal error**: stop after 5 tries. The PR leaves the Queue and its check says so. Try again when the PR changes or Kodiax restarts, not on the sweep. Do not add `kodiax:disabled`.
- **Postgres lost**: rebuild from GitHub. Decision history, Promotion memory and exact eligible times are gone.
- **Suspended or uninstalled**: stop work there. **Permission missing**: log which, and do not merge anything that depends on it.
- The health endpoint and logs are the only operator tools. Stopping the server stops merging, except a merge already sent.

### GitHub App access

- **Write**: Contents, Pull requests, Checks.
- **Read**: Metadata, Commit statuses, Administration, and org Members for team rules.
- **Events** must cover every row of the table above, including review threads, protection and ruleset changes, installations, teams and membership.
- Credentials stay outside the repo and are never logged.

## Testing Decisions

A good test describes a situation and checks what a user or GitHub would see. It does not check which internal functions ran, table contents or job names, so it survives a refactor. There is no prior art: the repo has no production code or tests yet. The [sandbox scripts](sandbox/) show real GitHub behaviour but are throwaway.

Two seams, agreed with the user:

**1. The decision function.** Facts in; conclusion, reason codes and next action out. No database or network. It covers:

- **Parity Cases** ([T16](issues/16-proving-parity.md)). Each names its source: Kodiak's public docs, one of our recorded choices or differences, or an observation. Every documented key has at least one case where it changes the Decision and one where it does not. Every intentional difference and numbered reading has at least one. A test fails if any key has no case. Keys are combined only where the docs or our decisions say they interact.
- Stack readiness, including mixed labels, blocked PRs mid-stack, and differing methods and messages.
- Merge Rules, including exclusions, uncertainty and which approvals count.
- Queue ordering and time limits, with time passed in as a fact.

**2. The whole application.** A signed webhook, a sweep or the passing of time goes in. Assertions are on what the in-memory GitHub then shows: merges, branches, checks, comments, labels and approvals. It uses real Postgres and a controllable clock. It covers:

- Finding and parsing config, including errors shown on checks.
- Single PRs and Stacks from label to landed, branch updates, Promotion and the Queue.
- Duplicate, missing, badly signed and out-of-order webhooks.
- Stopping at each point around a merge, then restarting. Nothing merges twice and Queue order is kept.
- Two copies running at once.
- Outages, rate limits, unknown merge results, internal errors and a lost database.
- The report command, asserting that it writes nothing to GitHub.

**The sandbox suite** is not a third seam. It is a small set of checks, run on demand against the sandbox repo, that the in-memory GitHub behaves like the real one: merging and updating Stacks, conflicts, commit messages, Promotion and publishing checks. The in-memory version must reproduce the surprises already found, such as merges accepted and later failing, updates that return the old head, and no event when a Stack is dissolved.

This repo is public, so company configs are never committed. Cases use rewritten equivalents with made-up names.

**Before cutover**

| Before | Must be true |
|---|---|
| The first company repo | All Parity Cases and the sandbox suite pass, and Kodiax has run on the user's personal repo for a week with no wrong merge, update or approval |
| Every company repo | Its own report has been reviewed |
| Each later repo or group | The previous one has had a clean week |

A wrong merge or approval sends that repo back to Kodiak and pauses cutovers until a new Parity Case reproduces the problem and passes. A missed or late merge gets a new case only.

## Out of Scope

- **Label Rules.** Designed in T11 and built after v1.
- **Web UI**, its API, and stuck alerts. These are v2.
- **Batching**, merge windows, freezes, and dependency rules by package name. Reconsider batching if a strict trunk's Queue regularly cannot keep up.
- **GitHub merge queue support.** Reopen if a company repo uses it.
- **Retargeting, rebasing or merging Inferred Stacks** without Promotion.
- **Org rules a repo cannot switch off**, and personal merge preferences.
- **A dry-run mode.** Kodiak and Kodiax never run on the same repo.
- **Testing a live Kodiak**, unless a repo's report shows a surprise.
- **Company operation**: hosting, secrets, security review, rate-limit budgets, check batching, backups, a pause command, releasing a Queue by hand, and alerts.
- **GitHub Enterprise Server**, billing and public hosting.

## Further Notes

### Gaps filled by this spec

The planning tickets left these open. The user accepted these defaults on 2026-12-18 when approving the build tickets:

1. **Names of the two new keys**, and `automerge-stack` as the default Whole-Stack Label. A default is needed because a Kodiak Config cannot set Kodiax-only keys.
2. **A merge GitHub refuses** for a reason Kodiax did not foresee: the entry drops out and does not rejoin until something about the PR, its Stack or the trunk's rules changes. Otherwise it could loop forever.
3. **`update.ignored_usernames` on a strict trunk**: such a PR is not updated even at the Front, unless the autoupdate label overrides it. While out of date it does not join the Queue, and the check says a person must update it.
4. **`show_missing_automerge_label_message = false`** hides the "how to request a merge" hint but not the check.
5. **Server errors during a merge**: T07 adds `kodiax:disabled` when the result is unclear, while T18 first waits 10 minutes. This spec follows T18, the later decision.

### Not yet tested against GitHub

Check these early, because a surprise could change the design:

- Receiving webhooks in Kodiax, and publishing checks. The sandbox App needs Checks write first, which is a human step.
- `rebase_fast_forward` on single PRs: how an App can do it on a protected branch without bypass rights. If it cannot, it becomes an intentional difference.
- PRs that change workflow files. Kodiak documents needing Workflows write, and no ticket covers it. Add the permission if the sandbox shows it is needed.
- Adding a PR to an existing Stack, promoting a chain that contains a draft, and whether plain `gh pr create --base` leaves an Inferred Stack.
- Updates that change a PR's diff, forks, and trunks that require linear history.
- A Stack merge that fails partway. GitHub's docs disagree about whether PRs below stay merged, so Kodiax must read the result for each PR.
- Team rules, which need an organisation.

### Other notes

- The parity research says there are 38 documented keys, but its table has 36 rows plus three older names. Recheck the list against Kodiak's config reference before writing the test that every key has a case.
- Both Stack update methods are undocumented by GitHub, which may also add its own. Nothing outside the GitHub module may depend on how updates work.
- Whatever adds the team's risk labels today must keep running after cutover.
- If `kodiax/merge-rules` is required and Kodiax is down, PRs still waiting for it need a GitHub bypass.
- Code pushed after `risk-0` is added is approved again without another look. This matches Kodiak and was accepted.
- The build tickets are 21 to 81 in [issues](issues/). Tickets 01 to 20 are the planning record.
