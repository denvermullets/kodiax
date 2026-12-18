# How the queue orders PRs and Stacks

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 08, 10

## Question

What is a queue entry when Stacks exist, and how do Stacks and single PRs share a target branch fairly on a very active repo? Cover priority labels, whether a Stack holds the queue while its checks run, partial failure, ejection and re-entry.

Added from [the Stack label decision](08-stack-merge-semantics.md):

- A Stack may land in several steps: ready PRs from the bottom, runs with the same merge method, or one PR at a time for commit messages. Decide whether it keeps its place in the queue between steps, while checks re-run on the PRs above.

Added from [the parity decision](07-parity-boundaries.md): Kodiax acts on any protected target branch. Kodiak's docs disagree on whether a queue covers a repo or one target branch, and do not say what orders it or breaks a tie between priority labels.

Added from [the branch update decision](10-branch-updates.md): a PR gives up the front when a required check has not started 10 minutes after an update, or when an update fails permanently. Decide where it rejoins once it is eligible again.

## Answer

Decided with the user on 2026-12-18. Each target branch has its own Queue, and a Stack takes one place in it. "Strict" means GitHub requires a PR to be up to date with the trunk before merging.

**Joining and order**

1. **Scope**: one Queue per repo and target branch, each independent. A Stack belongs to its trunk's Queue.
2. **Queue Entry**: one per single PR and one per Stack. A Stack's entry covers the PRs that would land next: the ready run from the bottom under Automerge Labels, or every PR under a Whole-Stack Label.
3. **Joining**: an entry joins once requested, with only running required checks or a branch update left. Missing approvals, failed checks, conflicts, drafts and blocking labels keep it out. Under a Whole-Stack Label, every PR must meet that bar.
4. **Order**: by when the entry became eligible to join. Kodiax stores that time. If it is lost, or at cutover, it uses label time, then PR number.

**At the Front**

5. **Who waits**: on a strict trunk, the Front holds everyone else while its checks run. On other trunks, each entry lands as soon as it is ready.
6. **`prioritize_ready_to_merge`**: an entry needing no update can pass ordinary entries, never a priority one.
7. **Priority label**: takes over the Front at once unless a merge has already been sent. The interrupted entry stays next in line. Several priority entries follow the normal order and do not interrupt each other. In a Stack, the label counts only on a PR about to land; under a Whole-Stack Label, it counts on any PR.
8. **Trunk moved by a merge outside Kodiax**: the entry keeps the Front, updates and runs its checks again, with no limit on retries. If it keeps happening, the check says why.
9. **Time limit**: 60 minutes per CI run by default, set by a new `.kodiax.toml` key. Then the entry goes to the back and the check names what was still running. With nothing else waiting, it stays. The limit restarts from zero after a GitHub outage or a Kodiax restart, as [the failure decision](18-failure-and-recovery.md) sets out.

**Stacks at the Front**

10. **Landing in steps**: the Stack keeps the Front until every PR that was ready when it got there has landed. The check names the GitHub setting that would avoid the steps, if there is one.
11. **PRs that become ready later** form a new entry. Under a Whole-Stack Label, a PR added to the Stack makes the entry leave until every PR is ready.
12. **Partial failure**: under Automerge Labels, the PRs below the failure land and the rest drop out. Under a Whole-Stack Label, nothing lands and the entry drops out.

**Dropping out**

13. **Rejoining** is always at the back with a new eligible time, flaky checks and [checks that never start](10-branch-updates.md) included. Only an entry interrupted by a priority label keeps its place.
14. **New commits**: a waiting entry keeps its place if it is still eligible. At the Front, a push sends it to the back. Kodiax's own updates do not count.

**Difference from Kodiak**: on trunks that are not strict, entries do not wait for each other. Kodiak documents first come, first served, so this belongs in the list in [the parity decision](07-parity-boundaries.md).

**Known limit**: a strict trunk lands one entry per CI run, so 20-minute CI allows about 3 an hour. The user accepted this for v1 without numbers for the busiest company repo; see [Is one Queue Entry per CI run fast enough?](17-queue-throughput.md).

## Comments

**2026-12-18: grilling round 1, decided.** The user accepted all six recommendations. "Strict" means GitHub requires a PR to be up to date with the trunk before merging.

1. **Scope**: one queue per repo and target branch, each independent. A Stack belongs to its trunk's queue.
2. **Entry**: one per single PR and one per Stack. A Stack's entry covers the PRs that would land next: the ready run from the bottom under Automerge Labels, or all of them under a Whole-Stack Label.
3. **Joining**: once requested, with only running required checks or a branch update left. Missing approvals, failed checks, conflicts, drafts and blocking labels keep it out. With a Whole-Stack Label, every PR must meet that bar.
4. **Order**: by when the entry became eligible to join. Kodiax stores that time. If it is lost, or at cutover, fall back to label time, then PR number.
5. **Holding the front**: on a strict trunk the front holds everyone else, unless `prioritize_ready_to_merge` is on. On a trunk that is not strict, each entry lands as soon as it is ready. List this as an intentional difference, since it may not match Kodiak's order.
6. **Priority label**: takes over the front at once unless a merge has already been sent. The interrupted entry stays next in line. Several priority entries go in the order of decision 4 and do not interrupt each other.

**2026-12-18: grilling round 2, decided.** The user accepted all eight recommendations.

7. **A Stack landing in steps** keeps the Front until every PR that was ready when it got there has landed. The check names the GitHub setting that would avoid the steps, if there is one. Other PRs form a new entry, ordered by when they became eligible.
8. **The set of PRs is fixed at the Front.** PRs that become ready later form a new entry. With a Whole-Stack Label, a PR added to the Stack makes the entry leave until every PR is ready.
9. **Partial failure**: under Automerge Labels, the PRs below the failure land and the rest drop out. Under a Whole-Stack Label, nothing lands and the entry drops out.
10. **Rejoining** is always at the back with a new eligible time, flaky checks included. Only an entry interrupted by a priority label keeps its place.
11. **Pushes**: a waiting entry keeps its place if still eligible. At the Front, a push sends it to the back. Kodiax's own updates do not count.
12. **Checks that never finish**: 60 minutes per CI run by default, set by a new `.kodiax.toml` key. Then the entry goes to the back and the check names what was running. With nothing else waiting, it stays.
13. **Priority label in a Stack** counts only on a PR about to land. Under a Whole-Stack Label, any PR's priority label moves the entry up.
14. **`prioritize_ready_to_merge`** can pass ordinary entries, never a priority one.

**2026-12-18: grilling round 3, decided.** The user asked what happens on a very active repo if something lands before the whole Stack can.

15. **Trunk moves from outside while an entry is at the Front**: it keeps the Front and tries again, with no retry limit and a fresh 60 minutes per CI run. If it keeps happening, the check says merges outside Kodiax are the cause.
16. **Throughput**: asked, but the user gave no numbers for the busiest repo. Batching stays out of v1 for now, and the question moves to [its own ticket](17-queue-throughput.md).
