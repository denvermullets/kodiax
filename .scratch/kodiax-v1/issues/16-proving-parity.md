# How we prove parity without Kodiak's tests

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 07

## Question

How do we show that Kodiax makes the decisions set out in [the parity decision](07-parity-boundaries.md), given that we cannot open Kodiak's source or tests? Cover what the parity cases are written from, which unclear behaviours the team relies on enough to test against a live Kodiak, where that Kodiak would run, and what must pass before a repo is cut over.

Added from [the runtime decision](14-runtime-architecture.md): decision logic is pure, so a parity case can be a snapshot of facts and an expected Decision. The GitHub module has an in-memory fake and a small suite against the sandbox repo.

## Answer

Decided with the user on 2026-12-18. Parity is shown by Parity Cases run against the pure decision logic, a few observations of a live Kodiak, and a read-only report on each repo before it is cut over.

**Parity Cases**

1. **Sources**: each case is a snapshot of facts and an expected Decision, and names where the expectation comes from: Kodiak's public docs, our recorded choices and intentional differences, or an observation of a live Kodiak. An observation beats the docs, unless the result is listed as a Kodiak bug or an intentional difference.
2. **Coverage**: every documented key has at least one case where it changes the Decision and one where it does not. Every intentional difference and every numbered choice in [the parity decision](07-parity-boundaries.md) has at least one case. Keys are combined only where the docs or our decisions say they interact. A test fails if a key has no case.
3. **Real configs**: this repo is public, so company configs are never committed. Cases use rewritten equivalents with made-up names. The real files are run through Kodiax's config reader locally before cutover.

**Observing a live Kodiak**

4. **Only four behaviours**, because the team's known config depends on them: approving again after a push, approving drafts, how the title pattern matches, and whether labels ignore case. Everything else keeps the cautious reading already chosen.
5. **Where**: hosted Kodiak on a new personal sandbox repo, never `denvermullets/kodiax`. If it does not accept new installs, look at past PRs in a company repo, read-only. No self-hosting, because that means handling Kodiak's code.

This became [its own ticket](20-observe-live-kodiak.md), later closed without the sandbox test. The four behaviours keep the cautious reading too, until a repo's report gives a reason to test them.

**Before a repo is cut over**

6. **A one-off report**, from a command a person runs with their own GitHub access while Kodiak is still installed. It writes nothing to GitHub. It lists config errors and unknown keys, intentional differences that affect the repo, any required Kodiak check or merge queue, and what Kodiax would do with each open PR now. Someone reviews anything surprising. Kodiax is not installed and nothing keeps running, so this is not a dry-run mode.
7. **Gates**:

| Before | Must be true |
|---|---|
| The first company repo | All Parity Cases and the sandbox suite pass, and Kodiax has run on the user's personal repo for a week with no wrong merge, update or approval |
| Every company repo | Its own report has been reviewed |
| Each later repo or group | The previous one has had a clean week. Small repos can move in groups |

8. **Going back**: a wrong merge or wrong approval sends that repo back to Kodiak (uninstall Kodiax, reinstall Kodiak) and pauses further cutovers until a new Parity Case reproduces the problem and passes. A missed or late merge gets a new case but does not force a return.

## Comments

**2026-12-18: grilling round 1, decided.** The user accepted all seven recommendations. The Answer holds the detail.
