# Is one Queue Entry per CI run fast enough?

Map: [Kodiax v1 spec](../map.md)
Type: task
Status: resolved
Blocked by: none

## Question

On a strict trunk, [the queue decision](09-queue-model.md) lands one Queue Entry per CI run. Does that keep up with the busiest company repo?

The user needs to find, for that repo: whether GitHub requires branches to be up to date, how long required CI takes, and how many PRs merge on a busy day. Nothing changes if the trunk is not strict or the merges fit. If they do not, reopen batching, which the map rules out of v1, before the spec is final.

## Answer

Decided with the user on 2026-12-18: v1 starts with one Queue Entry per CI run, and batching stays out. The numbers above were not gathered and the spec does not wait for them. Reconsider batching after v1 if a Queue on a strict trunk regularly cannot keep up.
