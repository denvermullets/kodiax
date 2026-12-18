# What existing GitHub labelling options miss

Map: [Kodiax v1 spec](../map.md)
Type: research
Status: resolved
Blocked by: none

## Question

What do existing options for labelling pull requests automatically cover, and what gaps could Label Rules fill?

Cover GitHub's built-in features, `actions/labeler`, and a few widely used alternatives, from their primary docs. Compare conditions (paths, branches, author, team, size, title, stack position), label removal, fork handling, permissions, latency and configuration burden. Note which conditions Merge Rules would also need.

## Answer

GitHub has no built-in PR auto-labelling that I found. `actions/labeler` covers only paths, base/head branch and `sync-labels`; srvaroa/labeler, release-drafter's autolabeler and size labelers cover author, team, title, size and draft, so simple labels are already well served. Real gaps: one central config instead of a workflow and file per repo, fork handling without `pull_request_target`, stack-position conditions (no surveyed tool has one), labels driven by current review/check state, and explainability. Mergify's rules engine is sunset (2027-12-31), leaving no maintained hosted equivalent. Merge Rules should share the condition vocabulary and add review, check, mergeable and stack conditions.

Findings: [labelling-landscape.md](../research/labelling-landscape.md)
