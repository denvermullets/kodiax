# Do two checks on every PR fit GitHub's limits?

Map: [Kodiax v1 spec](../map.md)
Type: task
Status: resolved
Blocked by: 14

## Question

[The runtime decision](14-runtime-architecture.md) assumes that publishing checks counts towards GitHub's limit of 500 content-creating requests an hour per installation. GitHub's rate limit page does not say. Find out enough to confirm or relax that assumption:

- Look for a documented answer first. Do not deliberately exceed the limit to find it.
- Give the sandbox App Checks write (a human step), then publish and update `kodiax` and `kodiax/merge-rules` on a sample Stack. Record the calls used, any limit headers, and which webhooks Kodiax's own checks send back.
- Estimate the hourly load for about 50 engineers and 50+ repos, including the first install, when every open PR needs its checks at once.

If the load does not fit, reopen where checks appear or how often they update.

## Answer

Closed as out of scope on 2026-12-18, without investigating. The user does not want to worry about rate limits for the PoC, as recorded in [What Kodiax does when something fails](18-failure-and-recovery.md). Whether checks count towards the content limit stays unknown. Reopen the question before company use.

Publishing checks is still untested and needs Checks write on the sandbox App. The build can cover that.
