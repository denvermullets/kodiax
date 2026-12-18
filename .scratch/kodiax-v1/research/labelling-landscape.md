# Labelling landscape for pull requests

Ticket: [03](../issues/03-labelling-landscape.md). Researched 2026-12-18 from public pages only. Fetched pages were read through a summarising fetch tool, so exact wording should be re-checked before quoting. Items marked **[Fact]** are from the cited page; **[Inference]** is my own reading.

## 1. GitHub built-in features

- **[Fact]** GitHub's "Managing labels" page describes only manual application ("Anyone with triage access ... can apply and dismiss labels"), default labels created with a new repository, and deletion. It mentions no automatic application. <https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels>
- **[Fact]** Project built-in workflows set status, close issues, archive items and add items. None apply labels. <https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations>
- **[Fact]** A web search for a native auto-label setting or ruleset option found nothing; every hit was Actions- or App-based.
- **[Not checked]** Issue-template `labels:` front matter (applies to issues, not PRs, as far as I know) and PR templates. I did not fetch these pages; treat "no built-in PR labelling" as "none found", not proven absent.
- **[Fact]** GitHub now has stacked pull requests (public preview per docs.github.com, private preview per gh-stack site, so status is inconsistent). Stack data appears in workflow expressions as `github.event.pull_request.stack`, present only when the PR is in a stack. Stacks are same-repo only. Rulesets, required checks and CODEOWNERS are evaluated against the stack base, and a PR merges only when every PR below it qualifies. The page documents no label behaviour and no REST/webhook shape for stacks. <https://docs.github.com/en/pull-requests/reference/stacked-pull-requests>, <https://github.github.com/gh-stack/>

## 2. Comparison

| Tool | Conditions | Label removal | Fork handling | Permissions | Latency / trigger | Config burden |
|---|---|---|---|---|---|---|
| **actions/labeler** [repo](https://github.com/actions/labeler) | `changed-files` globs (4 any/all modes, `!` negation), `base-branch` and `head-branch` regex; `any`/`all` combinators. No author, team, size, title, draft. | `sync-labels` (default false): removes configured labels that no longer match; never touches labels absent from config. Remove and add are separate requests. | `pull_request` on forks gets read-only token and fails with "Resource not accessible"; fix is `pull_request_target`, which README warns is risky; README says default policy changes on 2026-12-02 so Actions policy must allow it. | `pull-requests: write`; `issues: write` to create labels | Runs as a workflow on PR events; Actions queue plus checkout time | One YAML file per repo, `.github/labeler.yml`, plus a workflow file per repo. `max-files-changed` and `changed-files-labels-limit` guards. |
| **srvaroa/labeler** [repo](https://github.com/srvaroa/labeler) | Widest set: author, team membership, author can merge, title/body/branch/base-branch regex, files regex, draft, mergeable, size (add+delete, `exclude-files`), age, last-modified; `negate`. | On by default: unsets label when any condition fails; `appendOnly: true` keeps it. | Not described on the page. Triggers include `pull_request_target` and `schedule`. | Passes `GITHUB_TOKEN`; no permissions model documented | Action on PR/issue events; `schedule` re-scans all active PRs | Config `.github/labeler.yml` plus workflow per repo; AND within a matcher, OR across matchers for same label. Maintenance not stated (194 commits, 8 open issues). |
| **release-drafter autolabeler** [repo](https://github.com/release-drafter/release-drafter) | `files` globs; `branch`, `title`, `body` regex; `stop-on-match`, `fallback`. | `sync-labels: true` (default false) removes configured labels not selected; `dry-run` input. | Default `pull_request`; commented `pull_request_target` option for forks. | `pull-requests: write`, `contents: read` | Action on opened/reopened/synchronize/edited | Rules live in `.github/release-drafter.yml` with release-notes config. Active (v8, 1,787 commits). |
| **PR size labelers, e.g. CodelyTV/pr-size-labeler** [repo](https://github.com/CodelyTV/pr-size-labeler) | Size only: XS-XL thresholds, ignore globs, optional fail/comment on XL. | Page does not say. | Suggests `pull_request_target` for forks. | `pull-requests: write` | Action per PR event | Workflow only; thresholds as inputs. |
| **Mergify `label` action** [workflow](https://docs.mergify.com/workflow/), [conditions](https://docs.mergify.com/configuration/conditions/) | Large: `files`, `author`, `review-requested`, `approved-reviews-by`, `base`, `head`, `#files`, `#commits`, `label`, `draft`, `check-success`, `from-fork`, `head-repo-full-name`, `depends-on`. No attribute named stack. | `toggle` adds while matching and removes after; re-adds if a human removes it while it still matches. | `from-fork` condition available. | Hosted GitHub App | Evaluates PR state on events (App, not Actions) | Central `.mergify.yml`. **Workflow Automation (`pull_request_rules`) is marked Sunset and removal is 2027-12-31; docs advise against new use.** Hosted/commercial; pricing not on fetched pages. |
| **Rust triagebot autolabel** [docs](https://forge.rust-lang.org/triagebot/autolabels.html) | `trigger_files` (prefix match), `trigger_labels`, `new_pr`, `new_draft`, `new_issue`, `pr_merged`, `exclude_labels` globs | Removed for `new_pr`/`new_draft` when no longer true; other triggers not described. | Not described | Not described | Event driven (App-style) | `triagebot.toml`; project-specific bot, not a general product. Useful as a design reference only. |

Also seen but not examined: Probot "auto-labeler" app (regex on issue/PR text, `.github/auto-labeler.yml`, found only through search listings), PyTorch's AutoLabel bot (wiki page, not read). The Probot apps catalogue page I tried returned 404.

## 3. Sourced observations about the platform

- **[Fact]** Events caused by `GITHUB_TOKEN` do not create new workflow runs (except `workflow_dispatch`/`repository_dispatch`). So an Actions-applied label will not trigger another workflow listening to `labeled`; the labeller must use a PAT or App token. <https://docs.github.com/en/actions/concepts/security/github_token>
- **[Fact]** Fork `pull_request` runs get a read-only token (stated by actions/labeler's README; the GITHUB_TOKEN page did not repeat it).

## 4. Gaps (all **[Inference]** unless noted)

Existing tools are good enough for: path and branch labels (actions/labeler), size buckets (pr-size-labeler or srvaroa), author/title/draft (srvaroa). For one team with ~50 engineers and a handful of busy repos these are adequate, and the cost is copying two files into each repo. Kodiax should not compete on a bare glob-to-label rule.

Real gaps:

1. **Central config across 50+ repos.** Every Actions tool needs a workflow and a config in each repo. An App could read one org-level config (or per-repo override). This is the strongest case.
2. **No `pull_request_target` dilemma.** An App webhook receives fork PRs with its own installation token, so it avoids the Actions fork read-only problem and the pwn-request risk. For an internal tool with few forks this matters less.
3. **Stack position.** No surveyed tool has a documented stack condition (Mergify has none; labeler tools none). Candidate conditions: position in Stack, is-bottom, Stack size, labels inherited from the bottom PR, "any PR below is blocked". Native stacks expose `pull_request.stack` in workflow expressions, but the shape and API availability are not documented in what I read. Inferred stacks would need Kodiax's own detection.
4. **Rules as state, not events.** Mergify's evaluate-current-state and toggle model is the cleanest; the Actions tools react to event types (srvaroa's `schedule` is a workaround). A Label Rule evaluated against current state, including on merge-readiness changes (checks, reviews), gives labels like `ready-to-merge`, `blocked-by-stack`, `needs-review` without a per-event workflow. Existing tools mostly look at static PR attributes, not review/check state (Mergify does).
5. **Ownership of labels.** Only some tools state which labels they manage. A rule that manages exactly the labels it declares and never touches human-applied ones (actions/labeler semantics) while still re-adding or removing on change is a safe default; Mergify re-adds a label a human removed, which can annoy.
6. **Explainability.** None of the sources documents a "why was this label applied or not" surface. Fits the glossary's Decision concept.
7. **Per-user extra checks.** Team/author conditions exist in srvaroa and Mergify, but only srvaroa is Actions-based and lacks review state. User-specific rules (for example "PRs by X need a second approval") are a Merge Rule rather than a Label Rule.
8. **Ecosystem risk.** Mergify's rules engine is sunset (2027-12-31), so there is no maintained hosted option with this shape; actions/labeler's 2026-12-02 `pull_request_target` policy change adds friction for fork labelling.

## 5. Conditions Merge Rules also need

Merge Rules and Label Rules should share one condition vocabulary (**[Inference]**). From the surveyed condition sets, the union that matters:

- Changed paths (glob, negation, any/all).
- Base branch, head branch (regex).
- Author, author team membership, and reviewer/requested team.
- Title/body regex, draft, labels present or absent.
- Size (additions plus deletions, with excluded files), file count, commit count.
- Fork or not (`from-fork`).
- Review state: approved by user or team, count of approvals.
- Check state: named checks passed.
- Mergeable / conflicts.
- Stack: position, bottom or not, all below mergeable, stack size.
- Depends-on another PR (Mergify only).

Merge Rules differ in that they must only add requirements, never loosen GitHub's protections (glossary). That means they need review and check conditions that labelling rarely uses, plus a way to state a requirement (for example "two approvals", "check X passes", "label Y present") rather than just a match.

## 6. Open items for the map

- Is `pull_request.stack` also present in webhook payloads and the REST API, and is stacks still in preview? Pages disagree on status.
- Whether the Dec 2026 `pull_request_target` policy affects the company (public repos only per the fetched summary; internal repos unlikely).
- Not verified: srvaroa fork behaviour, pr-size-labeler removal behaviour, any GitHub template-based labelling.

## Correction

Added 2026-12-18 while updating the map. This file says stack data in webhooks and the REST API is undocumented. Other GitHub pages do document it: the [preview changelog](https://github.blog/changelog/2026-07-30-stacked-pull-requests-are-now-in-public-preview/) says `pull_request` webhook payloads include a `stack` object, and the [REST pulls reference](https://docs.github.com/en/rest/pulls/pulls) includes one in pull request responses. See [What GitHub's stack APIs let an App do](../issues/01-github-stack-api.md) for detail.
