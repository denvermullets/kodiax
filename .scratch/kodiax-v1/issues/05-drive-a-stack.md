# Can an App drive a Native Stack to merge?

Map: [Kodiax v1 spec](../map.md)
Type: prototype
Status: open
Blocked by: 01, 04

## Question

With an installation token and branches required to be up to date, can Kodiax take a three-PR Native Stack from labelled to merged without a human pressing "Rebase stack"?

Try the bottom PR, a mid-stack PR and the whole stack, with each merge method. Record what happens to the remaining branches, approvals, checks and commit signatures, which webhooks arrive, and how many API calls it takes. The prototype is throwaway.

Added from [the stack API research](../research/github-stack-api.md):

- Use its closing list of experiment questions as the checklist.
- Main test: does GraphQL `updatePullRequestBranch` with `REBASE` work with an installation token, bottom-up through a Stack, without duplicate commits or lost approvals? Only user reports say it works on stacked PRs.
- GitHub's docs describe `merge-async` as all-or-nothing in one place, and say PRs below a failure stay merged in another. Find out which happens.
- Check whether GitHub's own stack auto-merge (`includeStack`) is live in the sandbox, whether an App can enable it, and whether it ever updates an out-of-date Stack.
