# Kodiak documented behaviour (parity baseline)

Ticket: [02](../issues/02-kodiak-documented-behaviour.md). Researched 2026-12-18 from Kodiak's published docs only; no source or tests read. Behaviour is paraphrased; key names, types and defaults are verbatim.

Sources:
- CR = https://kodiakhq.com/docs/config-reference
- F = https://kodiakhq.com/docs/features
- R = https://kodiakhq.com/docs/recipes
- P = https://kodiakhq.com/docs/permissions
- T = https://kodiakhq.com/docs/troubleshooting
- W = https://kodiakhq.com/docs/why-and-how
- Q = https://kodiakhq.com/docs/quickstart
- S = https://kodiakhq.com/docs/self-hosting
- CL = CHANGELOG.md (permitted release notes), https://github.com/chdsbd/kodiak/blob/master/CHANGELOG.md

Caveat: pages were read through a summarising fetch tool, not raw. Re-read CR once by eye before locking the spec; the matrix below may have dropped a key.

## 1. Parity matrix (config keys)

Deprecated column: "yes" means the docs mark it deprecated. "alias" means an older name still documented.

| Key | Type | Default | Deprecated | Documented effect | Source |
|---|---|---|---|---|---|
| `version` | number, required | none | no | Only valid value is 1. The only required key. | CR, Q |
| `merge.automerge_label` | string or string[] | `"automerge"` | no | Label that opts a PR in. With an array, any one label triggers. Branch protection must still pass. Array form arrived in 0.30.0. | CR, CL |
| `merge.require_automerge_label` | boolean | `true` | no | If false, every PR that satisfies branch protection is merged with no label. | CR, F |
| `merge.show_missing_automerge_label_message` | boolean | `true` | no | Controls whether a status message appears when a label is required but absent. | CR |
| `merge.automerge_dependencies.versions` | string[] of `major`/`minor`/`patch` | `[]` | no | Dependency PRs are merged only for the listed bump types. Bump type is derived from the PR title/body; if it can't be determined, no merge. Author must also be in `usernames`. | CR, R |
| `merge.automerge_dependencies.usernames` | string[] | `[]` | no | Authors whose dependency PRs qualify. Write bot names without `[bot]`. | CR, R |
| `merge.block_on_neutral_required_check_runs` | boolean | `false` | no | If true, a required check run concluding neutral blocks the merge. GitHub itself counts neutral as passing. Added 0.50.0. | CR, CL |
| `merge.blocking_title_regex` | string (regex, `""` disables) | `"^WIP:.*"` | no (alias `merge.blacklist_title_regex`) | PRs whose title matches are not merged. | CR, CL |
| `merge.blocking_labels` | string[] | `[]` | no (alias `merge.blacklist_labels`) | Any listed label on the PR blocks the merge. | CR, CL |
| `merge.method` | enum `merge`/`squash`/`rebase`/`rebase_fast_forward` | first of `merge`, `squash`, `rebase` that the repo allows | no | Merge method. Choosing a method the repo disables is a configuration error. `rebase` conflicts with required signed commits. `rebase_fast_forward` rebases without rewriting commits and needs the "require up to date" rule plus at least one status check. | CR, F |
| `merge.delete_branch_on_merge` | boolean | `false` | no | Delete the head branch after merge. Skipped when the repo already auto-deletes head branches. | CR |
| `merge.block_on_reviews_requested` | boolean | `false` | yes (0.10.0), docs call it broken | Intended to hold merges until requested reviewers respond; comments can wrongly satisfy it. Docs steer users to branch protection's required reviewers. | CR, CL |
| `merge.notify_on_conflict` | boolean | `true` | no | On a conflict, comment on the PR and remove the automerge label. Only meaningful when the label is required. | CR, F, CL |
| `merge.optimistic_updates` | boolean | `true` | no | Update an out-of-date branch without waiting for running checks. Needs the "up to date" protection rule. If false, wait for checks first. | CR, F |
| `merge.dont_wait_on_status_checks` | string[] | `[]` | no | Named checks that are not waited on (deploys, manual gates). If one is still incomplete at merge time, the PR is skipped. | CR, F |
| `merge.update_branch_immediately` | boolean | `false` | yes (discouraged 0.13.0) | Updates PRs that are merge-eligible or waiting on checks. Docs recommend `update.always`. | CR, CL |
| `merge.prioritize_ready_to_merge` | boolean | `false` | no | A PR that needs no branch update merges immediately, skipping the queue. Can starve the longest-waiting PRs. | CR, F |
| `merge.priority_merge_label` | string | `null` | no | PRs with this label go to the front of the queue. Two such PRs: order unspecified. | CR, CL |
| `merge.do_not_merge` | boolean | `false` | no | Never merge. Pairs with `update.always` for update-only use. | CR, F |
| `merge.message.title` | enum `github_default`/`pull_request_title` | `"github_default"` | no | Use the PR title for merge and squash commit titles. GitHub's default depends on the method. | CR, R |
| `merge.message.body` | enum `github_default`/`pull_request_body`/`empty` | `"github_default"` | no | Commit body source. | CR, R |
| `merge.message.include_pr_number` | boolean | `true` | no | Append the PR number to the title. Applies only when `title` is not `github_default`. | CR |
| `merge.message.body_type` | enum `markdown`/`plain_text`/`html` | `"markdown"` | no | Format of the PR body when used as commit body. Applies only with `body = "pull_request_body"`. | CR |
| `merge.message.strip_html_comments` | boolean | `false` | no | Remove HTML comments from the body (PR templates). Markdown only. | CR, R |
| `merge.message.cut_body_before` | string | `null` | no | Drop everything before this marker in the body. Markdown only. | CR |
| `merge.message.cut_body_after` | string | `null` | no | Drop everything after this marker. Markdown only. | CR |
| `merge.message.cut_body_and_text` | boolean | `false` | no | Also drop the marker text itself. Applies only when a cut option is set. | CR |
| `merge.message.include_coauthors` | boolean | `false` | no | Add co-author trailers for other commit authors on the PR. | CR |
| `merge.message.include_pull_request_author` | boolean | `false` | no (obsolete workaround) | Add the PR author as co-author. Was a workaround for a 2020 GitHub squash change since reverted. | CR |
| `merge.message.include_pull_request_url` | boolean | `false` | no | Append a PR URL trailer to the commit body. | CR, F |
| `update.always` | boolean | `false` | no | Update any out-of-date PR immediately, not only at merge time. Labelled PRs only unless `update.require_automerge_label` is false. Costs CI load. | CR, F, R |
| `update.require_automerge_label` | boolean | `true` | no | With `update.always`, restrict updates to labelled PRs. | CR |
| `update.autoupdate_label` | string | `null` | no | A PR with this label is updated when behind, like a per-PR `update.always`. Overrides `ignored_usernames`. | CR, CL |
| `update.ignored_usernames` | string[] | `[]` | no (alias `update.blacklist_usernames`) | Authors whose PRs are never auto-updated. Drop `[bot]`. | CR, CL, R |
| `approve.auto_approve_usernames` | string[] | `[]` | no | Approve PRs opened by these users; re-approve if the approval is dismissed. | CR, CL, R |
| `approve.auto_approve_labels` | string[] | `[]` | no | Approve PRs carrying any listed label; re-approve if dismissed. Added 0.52.0. | CR, CL |

Coverage: 38 keys including `version`. No documented key controls the disable label, draft handling, or the status check name.

## 2. Config locations and fallback

- File is TOML at `.kodiak.toml` in the repo root, or `.github/.kodiak.toml`. Which wins if both exist is not stated (ambiguity 1). [CR, P]
- If a repo has no config, Kodiak looks in the org's `.github` repository; Kodiak must be installed on that repo too. [CR]
- Preconditions for acting on a PR: app installed on the repo, a config exists, branch protection exists on the target branch. Without protection Kodiak does nothing and says so. [CR, T, CL 0.5.0]
- A parse or validation error surfaces as a configuration error with a details page. [CL 0.5.0]
- Config is read from the PR's base branch, not the repo's default branch. [CL 0.41.0, added 2026-12-18]
- Minimal valid config is `version = 1`. [Q, CR]
- Webhook events carry no config; config is read from the repo at evaluation time (implied by Contents permission use). [P]

## 3. Label overrides

- Only `merge.method` is documented as overridable per PR. Three labels: `kodiak: merge.method = 'merge'`, `... 'squash'`, `... 'rebase'`. `rebase_fast_forward` has no label. [CR]
- The changelog writes the same thing without spaces (`kodiak:merge.method='rebase'`), so spacing tolerance is unknown (ambiguity 2). [CL 0.29.0]
- Labels that are config-driven rather than overrides: `merge.automerge_label`, `merge.blocking_labels`, `merge.priority_merge_label`, `update.autoupdate_label`, `approve.auto_approve_labels`.
- A fixed-name label, default `kodiak:disabled`, is applied after an unrecoverable merge error and must be removed by a human to re-enable. The page says "default", but no config key for it exists. [T]
- Precedence between an override label and the config value, and between conflicting override labels, is not documented (ambiguity 3).

## 4. Queue behaviour

- Webhooks go into a per-installation queue; events are parsed into PRs. [W]
- Each PR is then evaluated: config, merge state, branch protection, and whether it needs an update. [W]
- Ready PRs join a merge queue and merge first come, first served, even if a later PR needs fewer updates. [W, F]
- Queue scope: W says per repo with one serial worker; CL 0.34.0 says per target branch. Treat as per repo and target branch (ambiguity 4).
- Updates happen lazily: a PR is brought up to date only when it reaches the front, to minimise CI runs. `update.always`, `autoupdate_label` and `update_branch_immediately` change that. [W, F, R]
- `optimistic_updates` (default true) updates the front PR without waiting for its checks; false waits. [F]
- `prioritize_ready_to_merge`: a PR needing no update jumps the queue. `priority_merge_label`: label holder goes first. [F, CL]
- Draft PRs are never merged. Title regex and blocking labels veto. `do_not_merge` disables merging entirely. [F]
- Queue state is held in Redis (self-hosted needs Redis 5). [S, P]
- Dashboard listing of queues exists (hosted only). [CL 0.37.0]
- If the target branch requires GitHub's merge queue, Kodiak enqueues into it instead of merging. [F, CL 0.61.0, dated 2026-10-22 in the changelog, so confirm the date.]
- A "merge complete" status check is set after a merge. [CL 0.27.0]
- Conflicts: with a required label, comment and remove the label (`notify_on_conflict`). Conflict notification outranks the title-regex block. Without a required label, no label removal. [CR, CL]
- HTTP 500 on merge: Kodiak stops acting on that PR and applies the disable label, because the merge may have half-succeeded. [T]

## 5. Permissions and events

Repository permissions [P]:
- Administration: read (branch protection).
- Checks: write (Kodiak's own status check).
- Contents: write (merge, update, read config).
- Issues: write (closing issues via keywords).
- Pull requests: write (comments, PR data).
- Commit statuses: read.
- Workflows: read and write (PRs touching workflow files).
- Organization Members: read (review requests for users and teams).

Webhook events to subscribe to (from self-hosting; the permissions page lists none) [S]: check run, pull request, pull request review, pull request review comment, push, status. The webhook path is `/api/github/hook`; a webhook secret is required.

Other: Kodiak does not clone or use git. It reads titles, bodies, labels, checks and API fields. Self-hosted needs app id, app name, private key, secret; optional Enterprise API roots and an extra header, Sentry DSN. [P, S]

Not stated: whether Kodiak listens to `labeled`, `unlabeled`, `edited`, or `merge_group` events specifically (ambiguity 5).

## 6. Troubleshooting

- Stuck status: edit the PR (title, label) to force re-evaluation. [T]
- Not running on a repo: app installation does not include it. [T]
- Not running anywhere: reinstall; re-trigger by editing PRs. [T]
- No branch protection: Kodiak stays inactive. [T]
- Signed commits: merge and squash can be signed; rebase cannot (GitHub API limit). [T, F]
- Restrict-who-can-push enabled and Kodiak not allowed: merge is blocked and a "blocked by GitHub requirements" style status shows. [T, CL 0.22.0]
- Same status for other protection settings that clash with Kodiak; escalate to support. [T]
- HTTP 500 on merge: see queue section; remove the disable label to resume. [T]
- Enterprise IP allow lists must include Kodiak's outbound IPs (hosted only; irrelevant to us). [T]

## 7. Ambiguities to settle by observation

1. Both `.kodiak.toml` and `.github/.kodiak.toml` present: which is used, or does it error? Also whether the org-level fallback merges with or only replaces a missing repo config.
2. Exact override label grammar: spacing around `:` and `=`, quote style, case. Also how many forms Kodiak accepts.
3. Precedence when override labels conflict with each other or with `merge.method`, and what happens if the override names a method the repo has disabled.
4. Queue scope (per repo vs per target branch) and ordering key: label time, PR creation, or first-evaluated time. Also how a priority label ties break.
5. Which webhook actions re-trigger evaluation, and whether anything polls (for example checks completing with no event, or time-based ones).
6. Draft handling: ready-for-review transitions, and whether drafts get a status message.
7. How dependency version bump is parsed from title and body, and which bots' formats are recognised (Dependabot, Renovate).
8. Behaviour of `dont_wait_on_status_checks` when the check later fails; and whether required-vs-optional checks matter for it.
9. What counts as "branch protection passing": required reviews, code owner reviews, conversation resolution, stale-review dismissal, merge-commit-only rules; and how Kodiak reads the answer (GitHub's mergeable state versus its own evaluation).
10. `block_on_neutral_required_check_runs` with skipped checks; treatment of `skipped`, `stale`, `action_required` conclusions.
11. After Kodiak updates a branch, whether it waits for the new CI run, and how it handles checks that never start.
12. Behaviour when an update itself fails or conflicts; retry counts; what removes the label.
13. `require_automerge_label=false` interactions: `notify_on_conflict` is documented as moot, but status messages and the update gate are unclear.
14. Disable label: is the name configurable, which errors besides HTTP 500 apply it, and does removal fully reset state.
15. Merge commit message construction details: title/body for each method, PR number format, how `cut_body_*` interacts with `strip_html_comments` order, and what `body_type` html/plain_text actually render.
16. Whether the docs' `include_*` sections say `body = "pull_request"` (typo) while the valid value is `pull_request_body`; accept both?
17. `merge.method` default: "first allowed" order and what happens if repo settings change after queuing.
18. `auto_approve_*`: does it approve when the PR is a draft, from a fork, or when Kodiak's review would be the only required one; what happens on new pushes.
19. `ignored_usernames` and `[bot]` suffix: matched by stripped name only, case sensitivity, and whether it applies to the last committer or the PR author.
20. Behaviour with GitHub's native merge queue repos (0.61.0): which keys still apply, and whether a label is still required.
21. Whether Kodiak acts on PRs targeting non-default branches, and whether branch protection patterns with wildcards count.
22. Status check naming and whether branch protection can require Kodiak's own check, which affects the "merge complete" check.

## Notes for the map

- Map says queues are rebuilt from open labelled PRs. Docs say Kodiak keeps queue state in Redis; the rebuild assumption is fine for Kodiax but the label-less mode (`require_automerge_label=false`) means every open PR is a candidate, so the rebuild scan must cover all open PRs for such repos.
- Map treats merge queue use as unknown. Kodiak documents merge-queue enqueue support, so a parity claim exists even if the company doesn't use it.
- Webhook event list comes from the self-hosting page, not permissions.
- The docs describe no stacked-PR behaviour; stack behaviour is all new.

## Completeness check

On 2026-12-18 every key heading in the raw published config reference was compared with this file, and none were missing. Effects and defaults were not all re-verified.
