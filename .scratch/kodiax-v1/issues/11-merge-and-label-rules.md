# The shape of Merge Rules and Label Rules

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 03, 06

## Question

What conditions and requirements can Merge Rules express, and how are they written in `.kodiax.toml`? Label Rules should share the conditions. Cover authors, teams, paths and stack position; how several matching rules combine; whether rules apply per PR or across a Stack; who may change them; and which Merge Rules ship in v1.

Added from [the GitHub auto-merge decision](15-value-over-github-auto-merge.md):

- GitHub's auto-merge and manual merges can skip Merge Rules. Decide whether Kodiax publishes a required check to prevent that.
- The team's risk labels need no Merge Rules: the Kodiak Config and GitHub's required approvals cover them.

Added from [the config decision](06-config-resolution.md):

- Rules live only in `.kodiax.toml`. A repo's own config file replaces the Org Config entirely, so v1 has no org rules that a repo cannot switch off.
- A PR's own config change applies only after landing, and a Stack uses the trunk's config.

## Answer

Decided with the user on 2026-12-18. Merge Rules ship in v1. Label Rules are designed here and built after v1.

```toml
[[merge_rules]]
name = "Payments changes need the payments team"
if.paths = ["lib/payments/**", "!lib/payments/docs/**"]
if.target_branches = ["main"]
unless.authors = ["dependabot"]
require.approvals_from_teams = ["payments"]

[[merge_rules]]
name = "High risk needs three approvals"
if.labels = ["risk-3", "risk-4"]
require.approvals = 3
require.checks = ["security-scan"]
require.no_labels = ["needs-discussion"]
```

v1 is designed around three kinds of rule: certain paths need a given team's approval, certain authors or teams need an extra approval, and a certain label needs N approvals.

**Writing a rule**

1. **Conditions** (`if`): `authors`, `author_teams`, `paths` (globs), `labels`, `target_branches`, `in_stack`. Every condition must match; a list inside one means any of them. No `if` means every PR.
2. **Exclusions** (`unless`): the same conditions except `paths`. Any match skips the rule. In `if.paths`, `!` ignores individual files, so a PR touching both payments code and payments docs still matches.
3. **Requirements** (`require`): `approvals`, `approvals_from_teams`, `approvals_from_users`, `checks`, `labels`, `no_labels`. At least one is needed. A list of teams or users needs one approval from any of them; needing two teams takes two rules.
4. **Name**: required and unique, because explanations quote it.
5. **Several matching rules** all apply, in any order. One approval can count towards several. No rule cancels another.

**Judging a PR**

6. **Approvals that count**: people with write access, by each person's latest review. Kodiax's own and other bots' do not count. `approvals` is the total needed, not extra on top of GitHub's number. An author on the required team still needs another member's approval.
7. **Approvals before the latest push** count unless GitHub has dismissed them. Without GitHub's "dismiss stale approvals" setting, code pushed after an approval can merge unseen.
8. **When Kodiax cannot tell** (a misspelled or unreadable team, or a file list GitHub will not return in full), it holds the PR and says why. An uncertain condition counts as matching unless another condition already rules the rule out. A renamed file counts under both paths.
9. **Stacks**: each PR is judged on its own author, paths, labels and approvals. An unmet rule makes that PR not ready, and [the Stack decision](08-stack-merge-semantics.md) covers the rest.
10. **Queue**: an unmet rule keeps a PR out, except when only a running check is left. Checks named in a rule are treated like GitHub's required checks, including the 10-minute and 60-minute limits.

**Stopping bypasses**

11. **A separate check, `kodiax/merge-rules`**, covers only Merge Rules and passes when none are unmet. A repo admin chooses whether GitHub requires it. Otherwise GitHub's merge button and auto-merge can skip the rules.
12. **What it shows**: pending while a rule is unmet, naming the rule and what is missing. It fails only for a broken config or an unreadable team.
13. **Where it appears**: on every PR where a `.kodiax.toml` applies, even with no rules, so deleting the last rule cannot strand a required check. It keeps updating on drafts and PRs with a Disabled Label, so people can still merge by hand.
14. **Known limit**: if it is required and Kodiax is down, PRs still waiting for it need a GitHub bypass.
15. **Who may change rules**: Kodiax adds no restriction. Use CODEOWNERS with required code owner reviews on `.kodiax.toml`. A change applies only after landing, so a PR cannot loosen rules for itself.

**Label Rules, after v1**

16. `[[label_rules]]` uses `name`, `if` and `unless` as above, plus `apply = ["label"]`.
17. Kodiax removes a label when the rule stops matching, but only if Kodiax added it. If a person removes the label, Kodiax does not add it back.
18. `labels` is not allowed as a condition, so rules cannot trigger each other in a loop. Any label can be applied, Automerge Labels included.
19. Until they are built, `label_rules` is a config error that says so.

**Needed from GitHub**: team conditions and requirements need the App to have permission to read org members. The sandbox is a personal repo with no teams, so testing them needs an organisation.

## Comments

**2026-12-18: grilling round 1, decided.** The user accepted all seven recommendations and named no real rule that falls outside question 1.

1. **Purpose**: design v1 around three rules: certain paths need a given team's approval; certain authors or teams need an extra approval; a certain label needs N approvals.
2. **Conditions**: author, author's team, changed paths (globs), labels, target branch, and whether the PR is in a Stack. Not title, size, draft state, check state or exact stack position. Label Rules share these and can add more later. Teams need permission to read org members.
3. **Requirements**: a minimum number of approvals, approval from a listed team or user, a named check passing, a label present or absent.
4. **Combining**: all conditions in a rule must match, and a list inside one means any of them. Every matching rule applies, in any order. One approval can count towards several rules. No rule cancels another.
5. **Stacks**: checked per PR, on that PR's own author, paths, labels and approvals. An unmet rule makes the PR not ready, and the existing Stack behaviour follows.
6. **Bypass**: publish a separate check covering only Merge Rules, on every PR in a repo that has them, passing when none match. A repo admin chooses whether GitHub requires it. If required while Kodiax is down, PRs still waiting for it need a GitHub bypass.
7. **Who may change rules**: no Kodiax restriction. Use CODEOWNERS with required code owner reviews on `.kodiax.toml`.

Proposed shape: `[[merge_rules]]` entries with `name`, `if.<condition>` and `require.<requirement>`.

**2026-12-18: grilling round 2, decided.** The user accepted all eight recommendations, questions 8 to 15: key names, exclusions, whose approvals count, approvals before the latest push, uncertainty, the rules check, the Queue, and Label Rules. Question 13 widened round 1's question 6: the check appears wherever a `.kodiax.toml` applies, not only where rules exist. The Answer holds the detail.
