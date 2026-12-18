# How the queue orders PRs and Stacks

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 08, 10

## Question

What is a queue entry when Stacks exist, and how do Stacks and single PRs share a target branch fairly on a very active repo? Cover priority labels, whether a Stack holds the queue while its checks run, partial failure, ejection and re-entry.

Added from [the Stack label decision](08-stack-merge-semantics.md):

- A Stack may land in several steps: ready PRs from the bottom, runs with the same merge method, or one PR at a time for commit messages. Decide whether it keeps its place in the queue between steps, while checks re-run on the PRs above.

Added from [the parity decision](07-parity-boundaries.md): Kodiax acts on any protected target branch. Kodiak's docs disagree on whether a queue covers a repo or one target branch, and do not say what orders it or breaks a tie between priority labels.
