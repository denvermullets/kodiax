# Where v1 intentionally differs from Kodiak

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 02

## Question

Going through the parity matrix, which documented behaviours does v1 match, which does it change on purpose, and which does it drop? Cover deprecated options, behaviour without branch protection, conflict handling that removes the label, and every ambiguity the research listed.

Added from [the GitHub auto-merge decision](15-value-over-github-auto-merge.md):

- The team's Kodiak Config uses the deprecated `blacklist_labels` and `blacklist_title_regex`, an array of Automerge Labels, and `auto_approve_labels`. All must work unedited.
- On a conflict Kodiak removes the Automerge Label. With an array, decide which labels are removed. One of the team's is `risk-0`, which also records the PR's risk.

Added from [the Stack label decision](08-stack-merge-semantics.md):

- `rebase_fast_forward` is unsupported on Native Stacks, because `merge-async` does not offer it. List this as an intentional difference.
- On a Stack conflict, only the conflicting PR's Automerge Label is removed.
