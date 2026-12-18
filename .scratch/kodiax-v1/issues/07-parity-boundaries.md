# Where v1 intentionally differs from Kodiak

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 02

## Question

Going through the parity matrix, which documented behaviours does v1 match, which does it change on purpose, and which does it drop? Cover deprecated options, behaviour without branch protection, conflict handling that removes the label, and every ambiguity the research listed.

Added from [the GitHub auto-merge decision](15-value-over-github-auto-merge.md):

- The team's Kodiak Config uses the deprecated `blacklist_labels` and `blacklist_title_regex`, an array of Automerge Labels, and `auto_approve_labels`. All must work unedited.
- On a conflict Kodiak removes the Automerge Label. With an array, decide which labels are removed. One of the team's is `risk-0`, which also records the PR's risk.

Added from [the Stack label decision](08-stack-merge-semantics.md):

- `rebase_fast_forward` is unsupported on Native Stacks, because `merge-async` does not offer it. List this as an intentional difference.
- On a Stack conflict, only the conflicting PR's Automerge Label is removed.

## Answer

Decided with the user on 2026-12-18. v1 supports every documented key, deprecated names included, and drops none. Where the docs are unclear, Kodiax takes the reading that does not merge and explains it on the PR. A live Kodiak is tested only where the team relies on unclear behaviour.

**Intentional differences**

| Area | Kodiak, as documented | Kodiax v1 |
|---|---|---|
| Branch protection | Required on the target branch | Same, but GitHub rulesets also count. For a Stack, the trunk's protection counts |
| Conflict | Comments and removes the Automerge Label | Removes every Automerge Label except those also in `auto_approve_labels`, so `risk-0` stays and the PR can merge once ready again. One comment per conflict. In a Stack, only the conflicting PR is affected |
| Server error during a merge | Adds `kodiak:disabled` | Checks whether the PR merged first. Adds `kodiax:disabled` only if it did not, or the result is unclear. Also respects `kodiak:disabled` |
| `rebase_fast_forward` | Supported | Unsupported on Native Stacks, because `merge-async` does not offer it |
| GitHub merge queue | Adds PRs to it | Not in v1. Does nothing on branches that require it, and says so on the PR |
| Queue order, where the trunk does not require up-to-date branches | First come, first served | Each entry lands as soon as it is ready. Added by [the queue decision](09-queue-model.md) |

**Choices where the docs are unclear**

1. **Readiness**: GitHub's rules are the minimum and config only adds restrictions. Kodiax never uses bypass rights. Skipped checks pass; neutral ones pass unless `block_on_neutral_required_check_runs` is set.
2. **`dont_wait_on_status_checks`**: a listed check that GitHub requires still blocks until it passes. An optional one never blocks, even if it fails.
3. **`block_on_reviews_requested`**: wait while GitHub lists any outstanding review request, even though a comment can clear one.
4. **Conflicts with `require_automerge_label = false` or `notify_on_conflict = false`**: no label change and no comment, only the status. Merging resumes once the conflict is fixed.
5. **Automatic approval**: approve any matching PR except drafts, and again whenever the approval is dismissed, including after a push. So code pushed after `risk-0` is added is approved without another look. A stricter option could come later in `.kodiax.toml`.
6. **Merge method**: with none set, use the first of merge, squash and rebase that the repo allows, checked again at merge time.
7. **Merge method labels**: accept any spacing and either quote style, and override the config. If labels disagree or the repo disallows the method, wait and explain.
8. **Dependency PRs**: recognise Dependabot and Renovate formats. Every bump in a grouped PR must be an allowed type. If a version cannot be read, this setting does not request a merge.
9. **Commit messages**: the PR number is added as `Title (#123)`. HTML comments are stripped after the body is cut. `body = "pull_request"` is accepted as well as `pull_request_body`.
10. **Matching**: usernames match the PR's author, ignoring case and any `[bot]` suffix. Labels ignore case.
11. **Old and new key names together**: both apply, so a match on either blocking list or either title pattern blocks.
12. **Target branches**: any protected branch, including one protected by a wildcard pattern.
13. **Disabled label**: the name is fixed, and removing it triggers a completely fresh evaluation.

**Left to other tickets**: config file precedence to [config resolution](06-config-resolution.md), queue scope and order to [the queue model](09-queue-model.md), waiting for checks after an update and failed updates to [branch updates](10-branch-updates.md), the check's name and draft messages to [Decision history](13-decision-history.md), and which webhooks trigger evaluation to [runtime architecture](14-runtime-architecture.md).

## Comments

**2026-12-18: grilling round 1, decided.** The user accepted all ten recommendations.

1. **Default rule**: support every documented key, deprecated names included. Where the docs are unclear, take the reading that does not merge, explain it on the PR and list it in the spec. Test against a live Kodiak only where the team relies on the behaviour.
2. **Unprotected branches**: do nothing, as Kodiak does, but count GitHub rulesets as protection. For a Stack, the trunk's protection counts.
3. **Conflict label removal**: remove every Automerge Label except those also in `auto_approve_labels`, so `automerge` goes and `risk-0` stays. Comment once per conflict.
4. **`block_on_reviews_requested`**: wait while GitHub lists any outstanding review request, even though a comment can clear one.
5. **Server error during a merge**: check whether the PR merged first. Add `kodiax:disabled` only if it did not or the result is unclear. Respect an existing `kodiak:disabled`.
6. **Readiness**: GitHub's rules are the minimum and config only adds restrictions. Never use bypass rights. Skipped checks pass; neutral ones pass unless `block_on_neutral_required_check_runs` is set.
7. **Automatic approval**: approve any matching PR except drafts, and approve again whenever the approval is dismissed, including after a push.
8. **Merge method labels**: accept any spacing and either quote style, and override the config. If labels disagree or the repo disallows the method, wait and explain.
9. **Dependency PRs**: recognise Dependabot and Renovate formats. Every bump in a grouped PR must be an allowed type. An unreadable version means no merge request from that setting.
10. **GitHub merge queue**: leave out of v1, do nothing on those branches and say so on the PR, unless a company repo uses it.

Left to their own tickets: config file precedence (06), queue order (09), branch updates (10), the check's name (13).

**2026-12-18: grilling round 2, decided.** The user accepted all eight recommendations, questions 11 to 18: `dont_wait_on_status_checks`, conflicts without a required label, commit messages, default merge method, name matching, old and new key names together, target branches, and removing the disabled label. The Answer holds the detail.
