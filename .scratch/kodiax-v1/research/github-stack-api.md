# What GitHub's stack APIs let an App do

Ticket: [01-github-stack-api](../issues/01-github-stack-api.md) | Map: [Kodiax v1 spec](../map.md)
Researched: 2026-12-18. Only public pages were read. No Kodiak source was opened (ADR 0001); Kodiak issue threads were read as user reports.

Labels: **[Doc]** = GitHub documentation or machine-readable reference. **[Schema]** = GitHub's published OpenAPI or GraphQL schema as of 2026-12-18. **[Report]** = a user's claim, not GitHub's.

OpenAPI source: https://github.com/github/rest-api-description (`descriptions/api.github.com/api.github.com.json`, info.version 1.1.4, last commits 2026-12-17). GraphQL source: https://docs.github.com/public/fpt/schema.docs.graphql.

## 1. Status, plans, GHES

- **GA** on 2026-10-06; available on all github.com plans; GHES "in an upcoming release". [Doc] https://github.blog/changelog/2026-10-06-stacked-pull-requests-generally-available (served at blog.github.com/changelog/...). This settles the preview-vs-GA question: public preview preceded it, GA is dated 2026-10-06.
- Some docs pages still carry preview wording or tracking parameters (about-stacked-prs links with `public-preview-2026`), so treat them as stale where they differ from the changelog. [Doc] https://docs.github.com/en/pull-requests/get-started/about-stacked-prs
- No setup or enablement toggle: "require no setup or enablement". [Doc] https://docs.github.com/en/pull-requests/tutorials/roll-out-stacked-prs
- REST endpoints are `githubCloudOnly: false` and `enabledForGitHubApps: true`. [Schema] OpenAPI, operations `pull-request-stacks/*` and `pulls/merge-async`.

## 2. Stack model and limits

- Two or more PRs, one linear chain (no branching), all in the same repository; cross-fork stacks unsupported. [Doc] https://docs.github.com/en/pull-requests/tutorials/roll-out-stacked-prs , https://docs.github.com/en/pull-requests/reference/stacked-pull-requests
- No maximum stack size, rate limit or polling interval is documented anywhere read. [Doc, absence] https://docs.github.com/en/pull-requests/reference/stacked-pull-requests-apis-and-webhooks
- A stack closes once every PR has merged; a later `gh stack submit` starts a new stack rooted at trunk. [Doc] https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/merging-stacked-pull-requests
- Not supported in GitHub Desktop. [Doc] https://docs.github.com/en/pull-requests/get-started/about-stacked-prs
- If the base branch is deleted, the stack is retargeted instead of closing the bottom PR (branches are not rebased). [Doc] changelog above; https://docs.github.com/en/pull-requests/reference/stacked-prs-cli-commands

## 3. Discovering a stack and its order

- **Stack object on PRs.** REST `pull_request` objects carry `stack` (null if not stacked): `base.ref`, `base.sha`, `size`, `position` (1 = bottom), `id`, `number`. [Schema] OpenAPI `pull-request-stack`.
- **List stacks:** `GET /repos/{owner}/{repo}/stacks`, optional `?pull_request=N`, `per_page` (max 100), `page`. Returns `id, number, node_id, url, open, created_at, base.ref, pull_requests[]` (`number, state, draft, merged_at, head.ref, head.sha`), listed bottom to top. [Doc] https://docs.github.com/en/rest/pulls/stacks
- **Get stack:** `GET /repos/{owner}/{repo}/stacks/{stack_number}`; response has full PR objects. [Doc] same page.
- **GraphQL (read-only):** `PullRequest.stack: PullRequestStack` (`baseRefName`, `entries`, `id`, `number`, `size`) and `PullRequest.stackEntry` (`position`, `pullRequest`, `stack`). Timeline events `AddedToStackEvent` (with `stackId`, `stackNumber`) and `RemovedFromStackEvent` exist. [Schema] GraphQL schema; [Doc] https://docs.github.com/en/pull-requests/reference/stacked-pull-requests-apis-and-webhooks says GraphQL has no stack mutations.

## 4. Create, extend, dissolve

All [Doc] https://docs.github.com/en/rest/pulls/stacks, API version `2026-03-10`:

| Op | Call | Notes |
|---|---|---|
| Create | `POST /repos/{o}/{r}/stacks` body `pull_requests: [n,...]` bottom to top | 201. Each PR's base ref must equal the previous PR's head ref. 422 if invalid. |
| Extend | `POST .../stacks/{n}/add` body `pull_requests` | 200. First new PR's base must be the current top's head ref. 409 if the stack is being modified by another request. |
| Dissolve / remove | `POST .../stacks/{n}/unstack` (no body documented) | Removes unmerged PRs; queued or merged ones stay. 200 with stack if some remain, 204 if dissolved, 409 on concurrent change, 422 if every PR is locked. |

- Permissions: stacks reads need Pull requests read; create/add/unstack need Pull requests write; installation tokens (IAT) are listed as supported. [Doc] https://docs.github.com/en/rest/authentication/permissions-required-for-github-apps?apiVersion=2026-03-10
- Same endpoints, observed with `gh api` by one user: invalid order is rejected with "Pull requests must form a stack, where each PR's base ref is the previous PR's head ref."; probes of `/stacks/{n}/{rebase,restack,update-branch,sync}` returned 404. [Report] https://github.com/FrankRay78/gaffer-claude/issues/128 (comment of 2026-12-04, scratch repo)

## 5. Native vs Inferred: `gh pr create --base`, `gh stack`, web

- `gh stack link <branches|PRs>` creates a stack on GitHub from branch names or PR numbers/URLs; PRs not yet stacked form a new stack, existing PRs are never removed from a stack; mismatched bases on existing PRs are corrected. `gh stack submit` pushes, opens PRs with each base set to the branch below, and links them. [Doc] https://docs.github.com/en/pull-requests/reference/stacked-prs-cli-commands , https://github.com/github/gh-stack
- Web: create the PR on the parent branch and choose "Create stack"; if open PRs already form a chain (each base = head of the PR below), GitHub shows a banner offering to convert them. Linking happens on confirmation, not automatically. [Doc] https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-stacked-pull-requests
- `gh pr create --base <branch-below>`: GitHub's docs never say it creates a stack. By implication of the above (stack creation is an explicit step) it yields only a chain of PRs, which is the Inferred case. [Doc, by omission]
- One user observed that plain `gh pr create --base <branch-below>` leaves `GET /stacks` empty. [Report] gaffer-claude #128 above.
- Implication: the chain-conversion banner means web users can end up with either kind. Kodiax can also promote an Inferred chain itself with `POST /stacks` (valid when order and base/head rules hold).

## 6. Merging: `merge-async`

[Doc] https://docs.github.com/en/rest/pulls/pulls?apiVersion=2026-03-10 and [Schema] OpenAPI `pulls/merge-async`:

- `PUT /repos/{o}/{r}/pulls/{n}/merge-async`: "the required API for merging stacked pull requests"; for a stacked PR it includes all open downstack PRs, atomically (whole group merges, is queued, or nothing). Contents write permission (IAT supported). https://docs.github.com/en/pull-requests/reference/stacked-pull-requests-apis-and-webhooks , permissions page above.
- Body (all optional): `commit_title`, `commit_message`, `sha` (expected head; merge is cancelled if the PR is pushed to after), `merge_method` (`merge|squash|rebase`), `merge_action` (`default|direct_merge|merge_queue`), `bypass_rules` (bool, default false).
- Responses: 202 accepted (status `pending`, `details.uuid`, `merge_method`, `merge_action`, `expected_head_sha`); 200 already merged (`merged`, `details.sha`) or already enqueued; 400 not ready ("closed", "draft"; protections are NOT checked at this stage, `status: failed`); 409 a request already pending (returns its uuid); 403, 404, 422.
- Poll: `GET .../merge-async/{uuid}` returns `pending | merged (commit OID) | failed (message) | enqueued` (final for queue requests: queued, not merged). Result retained 24 h after last update, then 404. Needs Contents write.
- Protections and rules are evaluated when the merge runs; a violation shows up as `failed` when polling. "May take a few minutes." [Doc] apis-and-webhooks page.
- Legacy `PUT .../merge` returns 403 for stacked PRs; GraphQL `mergePullRequest` "does not support stacked pull requests". [Schema] GraphQL `mergePullRequest` description. The 403 text "Merging stacked PRs via this endpoint is not supported. Use the asynchronous merge endpoint instead." is [Report] from https://github.com/chdsbd/kodiak/issues/923 and gaffer-claude #128.
- Merge method: merge, squash, rebase supported; with merge commits GitHub makes one commit per PR (not one for the group). [Doc] changelog and about-stacked-prs.

Partial merges and order:
- Merging a mid-stack PR merges it and everything unmerged below; those above stay open, are rebased and retargeted to the base. You cannot merge a mid-stack PR "in isolation". [Doc] https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/merging-stacked-pull-requests
- Failure partway: PRs below the failure stay merged; fix the failed PR and retry. [Doc] https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-stacked-pull-requests
- User-observed: `merge-async` on a middle PR was accepted and merged it plus those below; each PR landed as its own squash commit; the PR above was retargeted to `main` and rebased automatically; when that rebase conflicted GitHub did nothing visible (no comment or run). A merge that could never succeed was accepted as `pending` and only then `failed`. [Report] gaffer-claude #128.

## 7. Keeping a stack up to date (the "branches must be up to date" problem)

- The stack must have linear history to merge. When it does not (a lower branch changed or trunk moved), the merge box shows **Rebase stack**: server-side, rebases each branch bottom-up and force-pushes, re-triggers CI; approvals are kept if the diff is unchanged, even with dismiss stale approvals; commits are signed per the GA changelog, but the managing page says server-side rebase commits are not signed (conflicting wording, likely the changelog is newer). [Doc] managing-stacked-pull-requests https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/managing-stacked-pull-requests ; changelog.
- After a merge, the next PR is rebased and retargeted automatically (signed when rules require signatures). [Doc] changelog; merging page.
- **No public API for Rebase stack** is documented: the REST stacks page and GraphQL schema have no rebase/sync operation. Absence confirmed in the OpenAPI paths (only `stacks`, `stacks/{n}`, `.../add`, `.../unstack`). [Schema] OpenAPI. A Kodiak maintainer says the same ("There isn't a public API to replicate this behavior") [Report] kodiak #923.
- REST `update-branch`: the OpenAPI marks `PUT /pulls/{n}/update-branch` as `enabledForGitHubApps: false`, while the permissions page lists it with Pull requests write, IAT supported. The two sources disagree. [Schema vs Doc] OpenAPI; permissions page. Docs do not mention stacks for it.
- Users report REST `update-branch` on a stacked PR returns 403 "Updating a stacked PR's branch via this endpoint is not supported." [Report] gaffer-claude #128.
- GraphQL `updatePullRequestBranch(input: {pullRequestId, expectedHeadOid, updateMethod: MERGE|REBASE})` exists and its schema text does not mention stacks either way. [Schema] GraphQL. **User reports:** it rebased a stacked top PR onto its base branch (conflict returns `PullRequest::RebaseConflictError`, head unchanged) [Report] gaffer-claude #128; and the same workaround is suggested on the Kodiak thread by ryanpeggs, 2026-11-30 [Report] kodiak #923. Not documented by GitHub as supported for stacks.
- Per-layer rebases are not the cascade: rewritten lower layers can leave duplicate commits above; a user advises per-layer `update-branch` merges bottom-up instead, flagged unverified by that author. [Report] https://github.com/ilteoood/pr-watchdog/issues/30
- Known bug report: after Rebase stack, the top PR's test-merge ref (`refs/pull/N/merge`) pointed at a stale orphan base; later reopened as issue #548. [Report] https://github.com/github/gh-stack/discussions/258
- Dealing with locally rebased stacks: `gh stack rebase` then `gh stack push`. [Doc] troubleshooting page.

## 8. Protections on upper PRs

- Protections and rulesets apply to every PR in the stack but are evaluated against the stack base (typically `main`), not each PR's own base: required reviews, status checks, CODEOWNERS, code scanning, required deployments (deploying a PR also satisfies it for PRs below). [Doc] https://docs.github.com/en/pull-requests/reference/stacked-pull-requests ; roll-out page.
- To merge PR N, all PRs below need approval and passing checks. [Doc] merging page.
- Bypass rules apply only to the bottom PR; `bypass_rules` input on merge-async. [Doc] stacked-pull-requests reference; changelog (users with bypass permission can merge the lowest unmerged PR).
- CI on `pull_request` workflows targeting the default branch runs for all PRs in the stack. [Doc] about-stacked-prs.

## 9. Webhooks

- `pull_request` payloads include `stack` (same shape as the REST `stack` object) while the PR is in a stack. [Doc] https://docs.github.com/en/pull-requests/reference/stacked-pull-requests-apis-and-webhooks
- New action `stacked` fires when a PR joins a stack. [Doc] changelog; roll-out page. [Schema] `webhook-pull-request-stacked` carries `action: stacked`, `stack`, `number`, `pull_request`.
- No `unstacked` pull_request action exists in the OpenAPI webhook schemas (the actions are the normal list plus `stacked`). Leaving a stack shows up only as the GraphQL `RemovedFromStackEvent` timeline item and as the `stack` object disappearing on later events. [Schema] OpenAPI webhook schema list; GraphQL.
- User report: on `stacked`, `github.base_ref` is the stack base while `pull_request.base.ref` is the branch below. [Report] gaffer-claude #128.
- Existing `enqueued`, `dequeued`, `auto_merge_enabled`, `auto_merge_disabled` actions remain. [Schema]

## 10. Auto-merge and merge queue

- Merge queue: stacks enter as a single merge group; ejecting a PR ejects everything above it; the queue may exceed its max size by up to 50 percent to keep a stack together. [Doc] merging page; changelog.
- Auto-merge: the 2026-10-06 changelog says it was "rolling out over the next few weeks"; the docs say enabling it on a stacked PR "applies to the entire group below and including that pull request". [Doc] changelog; https://docs.github.com/en/pull-requests/reference/stacked-pull-requests
- GraphQL now has `includeStack: Boolean = false` on `enablePullRequestAutoMerge`, `disablePullRequestAutoMerge`, `PullRequest.autoMergeRequest`, and `viewerCanEnableAutoMerge`/disable checks. [Schema] GraphQL schema 2026-12-18. So GitHub's own stack auto-merge is exposed in GraphQL only; no REST equivalent found. This contradicts nothing official, but the secondary blogs that said auto-merge is unsupported are out of date.
- Earlier user note that auto-merge was "coming soon" is docs-derived, untested. [Report] gaffer-claude #128.

## 11. What this means for Kodiax (facts only)

- A Kodiax-style merger must replace `PUT /merge` with `merge-async` plus polling for stacked PRs; merging PR N lands all below it.
- "Require branches to be up to date" has no documented App-callable cascade rebase; options are GraphQL per-layer `updatePullRequestBranch` (user-reported to work, undocumented) or letting a human press Rebase stack.
- Stack order and membership are fully readable through REST `GET /stacks` and webhook `stack` payloads.

## Questions only an experiment can settle

1. Does an installation token succeed on `PUT merge-async`, `GET /stacks`, `POST /stacks` with only Contents write and Pull requests write? (Permissions page says yes; untested.)
2. Does GraphQL `updatePullRequestBranch(REBASE)` work with an installation token (GraphQL needs a token that can write the head branch) on a stacked PR; on the bottom PR; does calling it bottom-up leave duplicate commits and satisfy the "linear history" merge requirement, and does it dismiss approvals?
3. Does REST `update-branch` truly return 403 for stacked PRs with an App token (OpenAPI says `enabledForGitHubApps: false`)?
4. Does `merge-async` on a mid-stack PR run when a lower PR is not approved: what `failed.message` appears, and how long does `pending` last?
5. Which `merge_method` values are honoured for the group, and does "Require branches to be up to date" make `merge-async` fail with a stale stack?
6. Does the `stacked` webhook fire on `gh stack link` of existing PRs, on the web banner conversion, and on Kodiax's own `POST /stacks`? What is emitted when a PR leaves a stack or the stack is dissolved? What does each PR in the stack receive after a partial merge (`edited` base change, `synchronize` from the auto-rebase)?
7. After a partial merge, what does GitHub do when the automatic rebase of the next PR conflicts (a user saw silence)? Does the stack stay linked?
8. Does GraphQL `enablePullRequestAutoMerge(includeStack: true)` work with an App token on github.com now, and can an App enable it for PRs it did not author?
9. Does a plain `gh pr create --base` chain stay Inferred, and does merging its top PR work with the legacy endpoint (it should, if it is not a Native Stack)?
10. Does `POST /stacks` work to promote a chain Kodiax finds, and does it fire any side effects (notifications, timeline)?
11. Rate-limit cost per merge (poll count, GraphQL cost) on the 24 h retention window.
12. Whether a stack with a closed (unmerged) mid-stack PR can be merged around, or blocks permanently.
