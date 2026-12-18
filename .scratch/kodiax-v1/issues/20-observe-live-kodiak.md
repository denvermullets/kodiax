# What a live Kodiak does in four unclear cases

Map: [Kodiax v1 spec](../map.md)
Type: task
Status: resolved
Blocked by: none

## Question

[The proving-parity decision](16-proving-parity.md) tests a live Kodiak only where the team's config depends on behaviour the docs leave unclear. Observe:

1. Is a PR with an `auto_approve_labels` label approved again after a push dismisses the approval?
2. Are drafts with such a label approved?
3. Does `blacklist_title_regex` match anywhere in the title or only at the start, and does case matter? [The parity decision](07-parity-boundaries.md) did not cover this.
4. Does label matching ignore case, for Automerge, blocking and approval labels?

Human steps: check that hosted Kodiak still accepts new installs, create a separate personal sandbox repo, and install Kodiak only there, never on `denvermullets/kodiax`. The agent prepares the checklist, config and test PRs. If new installs are closed, look at past PRs in a company repo, read-only, and record only the behaviour, with no company details. Do not self-host or open Kodiak's source.

Record each result. Where one contradicts choice 5 or 10 in the parity decision, ask the user whether to match Kodiak or list an intentional difference. Also settle the title pattern rule, even if it could not be observed.

## Answer

Closed on 2026-12-18 without running the sandbox test: the user does not consider it important right now. Nothing was observed for `auto_approve_labels`, the title pattern or label case. v1 keeps the choices already made:

1. **Approving again after a push**: yes, as in choice 5 of [the parity decision](07-parity-boundaries.md). Public PRs suggest Kodiak does the same.
2. **Drafts**: not approved, also choice 5. Public PRs suggest the same.
3. **Title pattern**: matches anywhere in the title and ignores case. This was not asked of the user; it follows their rule that unclear behaviour takes the reading that does not merge. A pattern that starts with `^` still matches only at the start.
4. **Labels**: ignore case, as in choice 10.

If a repo's report before cutover shows a surprise in one of these, run [the checklist](../sandbox/live-kodiak-checklist.md) then.

## Comments

**2026-12-18: hosted Kodiak is running, and public PRs suggest answers to 1 and 2.** The app's public page and Marketplace listing still offer installs, and it was approving public PRs the same day. Whether a new install succeeds is not yet tested. Kodiak's source was not opened.

| Behaviour | Seen on public PRs | Limit |
|---|---|---|
| Approves again after a push dismisses the approval | Yes, 2 to 6 seconds later: [swc 10709](https://github.com/swc-project/swc/pull/10709), [swc 12014](https://github.com/swc-project/swc/pull/12014), [petset 50](https://github.com/kubeops/petset/pull/50) | petset approves by username, not label; swc's setting was not found |
| Approves drafts | No. On [swc 10709](https://github.com/swc-project/swc/pull/10709) an approval dismissed while the PR was a draft was not renewed until 3 seconds after it was marked ready. [swc 11408](https://github.com/swc-project/swc/pull/11408) also stayed unapproved as a draft | Same |

Both agree with choice 5 in [the parity decision](07-parity-boundaries.md). Still to confirm for `auto_approve_labels`, along with questions 3 and 4, using [the checklist](../sandbox/live-kodiak-checklist.md).
