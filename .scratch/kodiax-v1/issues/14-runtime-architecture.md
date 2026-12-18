# The Elixir runtime and storage shape

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 09, 13

## Question

What runs, and where does the state live? Decide process structure, what guarantees one merge at a time per target branch, whether Postgres alone is enough for queue, jobs and history, whether Phoenix is in v1, and how the GitHub client is isolated for testing. It must run on one laptop for the PoC and leave room for the company's active repos.

Added from [the parity decision](07-parity-boundaries.md): decide which webhook actions trigger evaluation and whether anything polls. The docs do not say what Kodiak does.

Added from [the config decision](06-config-resolution.md):

- Config is read per base branch, and may come from the org's `.github` repo. Decide how changes to either are noticed and which open PRs are evaluated again.

Added from [the queue decision](09-queue-model.md): the time an entry became eligible must survive a restart, and so should which entry is at the Front and which of its PRs are included. The 10-minute and 60-minute limits need timers that survive a restart too.

Added from [the rules decision](11-merge-and-label-rules.md): reviews, labels, pushes and checks all change whether a rule is met, and so does team membership, which can change with no activity on the PR. Decide how each is noticed and how long team membership may be cached. `kodiax/merge-rules` must also be published on PRs nobody has asked to merge, which adds to the API budget.

Added from [the Inferred Stack decision](12-inferred-stacks.md): Kodiax must remember that it has already promoted a chain for the current Whole-Stack Label, so it does not undo a deliberate unstack. GitHub's schemas list no webhook action for leaving a Stack, so decide how Kodiax notices. It must also find chains from base and head branches.

Added from [the Decision history decision](13-decision-history.md): the `kodiax` check appears on every open PR where a config applies, and is refreshed when Queue position or another PR in the Stack changes, so decide how those updates are limited. Decisions are kept for 12 months and need pruning. Each change and the action it led to must be stored even if Kodiax stops partway. Merges and closures outside Kodiax must be noticed.

## Answer

Decided with the user on 2026-12-18. Kodiax is one Elixir application with Postgres as its only store. Webhooks say where to look, GitHub says what is true, and Postgres holds what GitHub does not know. The reasons are in [State lives in Postgres, not in processes](../../../docs/adr/0002-state-lives-in-postgres.md).

**What runs**

1. **Storage**: Postgres for Queues, Decisions, received webhooks and jobs, with Oban running the jobs. No Redis or message broker. Anything in memory is a cache that can be lost.
2. **Servers**: one running copy, safe for two to overlap during a deploy. No Elixir clustering.
3. **Web**: Phoenix as a JSON-only backend, with no LiveView, templates or assets. v1 has a webhook endpoint and a health endpoint. v2 adds an API; the user expects its frontend to be React, and that effort decides.
4. **Timers**: the 10-minute and 60-minute limits are deadlines stored in Postgres, with a scheduled job to act on each.

**Noticing changes**

5. **Receiving webhooks**: check the signature, save the delivery and its job in one transaction, then reply. Ignore a repeated delivery ID if the original was saved. If saving fails, return an error.
6. **Evaluating**: read current state from GitHub, never decide from webhook contents. Several webhooks for one PR within a few seconds become one evaluation.
7. **Triggers**:

| Change | Evaluates |
|---|---|
| PR opened, reopened, edited, pushed to, labelled, unlabelled, moved in or out of draft, stacked or closed | That PR and its Stack |
| Review submitted, edited or dismissed; review thread resolved or reopened | That PR and its Stack |
| Check or commit status changed, except Kodiax's own checks | Open PRs with that head commit |
| Push to a target branch | Its Front, and requested PRs targeting it |
| Branch protection or ruleset changed | Open PRs targeting affected branches |
| App installed, or repos added | Everything open in those repos |

8. **Sweep**: on startup and every 15 minutes, compare all open PRs with Postgres and evaluate any that differ. This finds missed webhooks, merges and closures outside Kodiax, and new conflicts on unrequested PRs. Every minute, check each Front. Kodiax does not ask GitHub to redeliver webhooks.
9. **Config**: a push that changes a config file evaluates every open PR that reads config from that branch, Stacks on that trunk included. An Org Config change does the same for every repo using it, spread out to protect the API budget. Parsed configs are cached by file version, and the sweep looks for versions it missed.
10. **Teams**: membership is cached for one hour and cleared early by a membership or team webhook. Teams a matching Merge Rule depends on are always read again just before merging, so an old cache can delay a merge but not allow a wrong one.
11. **Unstacking**: the Stack is read again in every evaluation and sweep, and just before merging.

**Acting safely**

12. **One merge at a time**: the merge is recorded before it is sent, and a database constraint allows one unfinished merge per Queue. After a crash, Kodiax checks with GitHub whether it happened before doing anything else. Updates and promotions are recorded first in the same way.
13. **Promotion memory**: a promotion stores the PRs and the label event that triggered it. If those PRs are unlinked while that label is still on, Kodiax waits. A newer label event allows one new promotion. A failed promotion that created no Stack does not count.
14. **Busy repos**: merges, branch updates and Front checks have their own job queue. Each repo runs only a few ordinary evaluations at once, and evaluations of the same PR or Stack never overlap. The API budget is tracked per installation.

**Publishing checks**, assuming they count towards GitHub's limit of 80 content-creating requests a minute and 500 an hour:

15. Publish only when the text changes. Times read "waiting since 14:05" so they need no refresh.
16. Publish at once for a new commit, a changed state or title, or any change to `kodiax/merge-rules`. Batch everything else, such as Queue position and Stack table changes, to one update per PR every 5 minutes.
17. When the budget runs low, merges and updates go first, then `kodiax/merge-rules`, then `kodiax`. Delayed updates keep only the latest text.

**Pruning**

18. A daily job deletes, in small batches, Decisions past the 12-month setting and raw deliveries after 7 days. An open PR always keeps its latest Decision.

**Testing**

19. **Decision logic is pure**: a snapshot of facts (PR, Stack, checks, config, Queue, current time) goes in; a conclusion, reasons and the next action come out. It makes no network or database calls.
20. **One GitHub module** makes every call, in Kodiax's terms, which keeps the undocumented Stack update replaceable. Tests use an in-memory fake, and a small suite against the sandbox repo checks the fake matches GitHub.

**Needed from GitHub**, beyond what earlier tickets list: read access to Administration for protection and ruleset webhooks, Commit statuses for status webhooks, and org Members for team webhooks.

**Not tested**: receiving webhooks in Kodiax, publishing checks, and whether checks count towards the content limit. The last two moved to [their own ticket](19-check-publishing-limits.md). Behaviour during outages moved to [What Kodiax does when something fails](18-failure-and-recovery.md).

**Changed later on 2026-12-18** by [the failure decision](18-failure-and-recovery.md): the API budget in item 14 and the check batching in items 16 and 17 wait for company use. The PoC publishes a check whenever its text changes, and waits when GitHub says to. The limits question was closed without an answer.

## Comments

**2026-12-18: grilling round 1, decided.** The user accepted recommendations 1 to 6 and 8. On 7, they said a later frontend would more likely be React, to suit the company's setup, so it was asked again in round 2.

1. **State**: Postgres is the only store, with Oban for jobs. No Redis or message broker. Anything in memory is a cache that can be lost. Timers are deadlines stored in Postgres, with a scheduled job to act on each.
2. **Webhooks are hints**: they say which PRs to look at, and Kodiax reads current state from GitHub before deciding. Several for one PR within a few seconds become one evaluation. Postgres is the authority only for what GitHub does not know: eligible time, the Front, promotions already done, and Decisions.
3. **Receiving**: check the signature, save the delivery and its job in one transaction, then reply. A repeated delivery ID is ignored if the original was saved. If saving fails, return an error. Raw deliveries are deleted after 7 days.
4. **Sweep**: on startup and every 15 minutes, compare all open PRs with Postgres and evaluate any that differ. Every minute, check each Front. No redelivery requests to GitHub.
5. **One merge at a time**: the merge is recorded before it is sent, and a database constraint allows one unfinished merge per Queue. After a crash, check with GitHub whether it happened before doing anything else. Updates and promotions are recorded first in the same way.
6. **Servers**: one running copy, safe for two to overlap during a deploy. No clustering.
8. **Testing**: decision logic is pure, from a snapshot of facts to a conclusion, reasons and next action. One GitHub module makes every call in Kodiax's terms; tests use an in-memory fake, and a small suite against the sandbox repo checks the fake matches.

GitHub facts from its docs, read 2026-12-18: failed deliveries are not retried automatically; the reply deadline is 10 seconds; a redelivery keeps its `X-GitHub-Delivery` ID; installations are generally limited to 80 content-creating requests a minute and 500 an hour. The pages read do not mention delivery order or whether publishing a check counts as creating content. Sources: [webhook best practices](https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks), [failed deliveries](https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries), [rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api).

**2026-12-18: grilling round 2, decided.** The user accepted all nine recommendations, questions 9 to 17: Phoenix as a JSON backend, triggers, config changes, team membership, check updates, unstacking, busy repos, pruning, and writing an ADR. The Answer holds the detail.
