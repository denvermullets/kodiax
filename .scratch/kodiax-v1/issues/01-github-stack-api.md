# What GitHub's stack APIs let an App do

Map: [Kodiax v1 spec](../map.md)
Type: research
Status: resolved
Blocked by: none

## Question

What can a GitHub App installation token do with Native Stacks today, according to GitHub's primary sources?

Cover: GA or preview status, plans and GHES; discovering a stack and its order; the endpoints to list, create, extend and dissolve stacks; `merge-async` inputs, results and failures; updating or rebasing a stack when branches must be up to date, including whether GraphQL `updatePullRequestBranch` with `REBASE` is documented for stacks; webhook payloads; auto-merge and merge queue support; how protections apply to upper pull requests; what happens to the rest after a partial merge; limits. Also whether `gh pr create --base` makes a Native Stack or only an Inferred one, compared with `gh stack` and the web interface.

Separate documented facts from user reports, and list what only an experiment can settle.

## Answer

GitHub stacks are GA on github.com since 2026-10-06. Stacks are readable and manageable through REST (`/stacks` list, get, create, add, unstack) and the `stack` object on PR payloads, with a `stacked` webhook action. Merging a stack requires `PUT .../merge-async` plus polling (it merges everything below the chosen PR atomically). Stack auto-merge is exposed in GraphQL via `includeStack`. There is no public API for Rebase stack. GraphQL `updatePullRequestBranch(REBASE)` working on a stacked PR is a user report only, not documented. `gh pr create --base` alone is not documented to create a Native Stack. Twelve open questions need an experiment.

Findings: [github-stack-api.md](../research/github-stack-api.md)

