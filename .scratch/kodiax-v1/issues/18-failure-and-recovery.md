# What Kodiax does when something fails

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 14

## Question

How does Kodiax behave when GitHub, Postgres or Kodiax itself fails, and what does a person see? [The runtime decision](14-runtime-architecture.md) already covers missed and duplicate webhooks and finding unfinished actions after a crash. Still to decide:

- A GitHub outage or exhausted rate limit: what pauses, whether Queue time limits keep running, and how work resumes without a flood.
- A merge whose result stays unknown: how long the Queue stays blocked, and who can release it. GitHub keeps `merge-async` results for 24 hours.
- A job that keeps failing because of a Kodiax bug: when it gives up, and how that differs from the `kodiax:disabled` case in [the parity decision](07-parity-boundaries.md).
- Postgres lost or restored from an older backup: what is rebuilt from GitHub and what is gone.
- The App suspended, uninstalled or missing a permission partway through.
- How whoever runs Kodiax finds out, and whether they can stop all merging at once.

## Answer

Decided with the user on 2026-12-18. When Kodiax cannot tell what is true, it does not merge. This covers the PoC; tooling for running it at the company is postponed.

1. **GitHub unreachable, or Kodiax off**: do nothing until GitHub can be read again, then run the normal startup sweep. Queue order is kept. The 10-minute and 60-minute limits restart from zero, so an outage or a sleeping laptop does not send the Front to the back.
2. **Rate limited**: wait as long as GitHub says, then retry. No budgeting or priority order in the PoC.
3. **Merge with an unknown result**: never send it again while the result is unknown.
   - Merged or failed: settle it at once.
   - `pending`: keep waiting, with the Queue blocked.
   - GitHub has no record of the merge and the PR is still open after 10 minutes: add `kodiax:disabled`, comment, and release the Queue. The 10 minutes count only while GitHub can be read.
4. **A Kodiax bug that keeps failing on one PR**: stop after 5 tries. The PR leaves the Queue, its check says "Kodiax hit an internal error", and the details go to the log. Try again when the PR changes or Kodiax restarts; the 15-minute sweep does not retry it. No `kodiax:disabled`, so a fix leaves no labels to clean up.
5. **Postgres lost**: rebuild open PRs, Stacks and Queues from GitHub, ordering Queues by label time, then PR number, as [the queue decision](09-queue-model.md) sets out. Decision history, promotion memory and exact eligible times are gone.
6. **App suspended or uninstalled**: stop work on those repos.
7. **Permission missing**: log which one, and do not merge anything that depends on it.
8. **Finding out and stopping**: logs and the health endpoint. To stop all merging, stop the server. A merge already sent cannot be recalled.

**Changes to earlier decisions**: the restarted time limits add to [the queue decision](09-queue-model.md). In [the runtime decision](14-runtime-architecture.md), API budgets and check batching (the budget in item 14, and items 16 and 17) wait for company use.

**Postponed to company use**: rate-limit budgeting and recovery order, check batching, backups and restoring from them, a pause command, releasing a blocked Queue by hand, and alerts.

## Comments

**2026-12-18: grilling round 1, not adopted.** Ten questions covered budgets, recovery order, an emergency stop, alerts and restoring backups. The user replied that this is a PoC and rate limits are not a concern yet, so the round was cut down.

**2026-12-18: grilling round 2, decided.** The user accepted all seven recommendations: outages and time limits, unknown merges, repeated internal errors, losing Postgres, lost access, logs only, and postponing the rest.

GitHub facts from its docs, read 2026-12-18: after a rate limit, clients must wait for `retry-after` or `x-ratelimit-reset`, otherwise at least a minute, and continuing to call may get the integration banned ([rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)). A suspended App cannot access that account's resources ([suspending](https://docs.github.com/en/apps/maintaining-github-apps/suspending-a-github-app-installation)). New permissions do nothing until approved ([modifying an App](https://docs.github.com/en/apps/maintaining-github-apps/modifying-a-github-app-registration)).
