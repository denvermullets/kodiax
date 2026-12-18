# Does v1 support Inferred Stacks?

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 01, 08

## Question

The team makes stacks through the gh CLI or the web interface. If those produce Native Stacks, are Inferred Stacks needed in v1, or can v1 only recognise them and explain why it is waiting? If they are needed, what do we retarget and rebase ourselves?

Added from [the stack API research](../research/github-stack-api.md): `gh stack` creates Native Stacks and the web interface offers to, but plain `gh pr create --base` appears to leave an Inferred Stack. An App can turn one into a Native Stack with `POST /stacks`, so a third option is to promote Inferred Stacks, automatically or on request, instead of rebasing them ourselves.

## Answer

Decided with the user on 2026-12-18. v1 supports Inferred Stacks only by promoting them to Native Stacks. It has no retarget, rebase or merge path of its own for them. Examples use a chain of A (bottom, targets `main`), B and C.

**Promotion**

1. **Trigger**: only a Whole-Stack Label, on any PR in the chain. Automerge Labels, risk labels and `require_automerge_label = false` never promote, so existing repos behave as they did under Kodiak.
2. **Timing**: as soon as the label is added, not when the PRs are ready. GitHub applies the trunk's protections to upper PRs only once they are in a Native Stack. Drafts and missing approvals delay the merge, not the promotion.
3. **Scope**: every open PR in the chain, from the trunk to the top. After that, [the Stack decision](08-stack-merge-semantics.md) applies unchanged.
4. **Refusals**: promote nothing, and explain on the labelled PR, if the chain splits, any PR comes from a fork, the bottom PR does not target a protected branch, any PR has the Disabled Label, or GitHub rejects the request.
5. **PRs added later**: if an unlinked PR sits on top of a Native Stack with a Whole-Stack Label, Kodiax adds it, with the same refusals. If it cannot be added, the whole Stack waits and says why. Without that label, Kodiax changes nothing, and the new PR's check says it is not linked.
6. **Changes of mind**: Kodiax never unstacks. Removing the label cancels the request but leaves the Native Stack. If someone unstacks the PRs while the label is on, Kodiax waits; removing and re-adding the label promotes them again.
7. **Visibility**: the check and the Decision say Kodiax linked the PRs. No comment.

**Without a Whole-Stack Label**

8. **Upper PR requested** (B has an Automerge Label): Kodiax waits. The check says B is in an unlinked chain and gives two fixes: link it on GitHub, or add the Whole-Stack Label.
9. **Bottom PR requested** (A has an Automerge Label): A merges as a single PR, for parity. Its check mentions the chain without blocking, because after a squash merge B may show A's changes again or conflict.
10. **After A lands that way**: A's branch stays while B uses it as a base. Kodiax does not retarget B; B's check says A has merged and the base needs changing.

**Basis**: the App has created Native Stacks from existing PRs with `POST /stacks` in the sandbox, with the permissions it already has. The user accepted the assumption that the team's stacks are mostly Native. If most turn out to come from plain `gh pr create --base`, revisit whether an Automerge Label on an upper PR should also promote.

**Not tested**: that plain `gh pr create --base` leaves an Inferred Stack (one user report, and implied by GitHub's docs), adding a PR with `POST /stacks/{n}/add`, and promoting a chain that contains a draft.

## Comments

**2026-12-18: grilling rounds 1 and 2, decided.** The user accepted all ten recommendations. The Answer holds the detail.
