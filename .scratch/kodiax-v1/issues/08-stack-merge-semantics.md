# How labels and readiness work across a Stack

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 05, 15

## Question

Given that merging a stacked PR merges everything below it, exactly when does Kodiax merge?

Settle: an upper PR labelled while a lower one is not; a ready bottom PR under an unready top; whether the Whole-Stack Label waits for everything or merges from the bottom as PRs become ready; which PR carries it; PRs added after labelling; a blocked, draft or conflicting PR mid-stack; a label removed mid-merge; commit messages and branch deletion per PR.
