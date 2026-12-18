# What Kodiax adds over GitHub's own stack auto-merge

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 05

## Question

GitHub announced auto-merge for Stacks in October 2026: select a group of pull requests and they merge together once all are ready. Where does Kodiax use that, and where does it do the work itself?

Settle whether the Whole-Stack Label simply turns on GitHub's auto-merge or Kodiax drives the merge, and what Kodiax offers that GitHub does not. Candidates are keeping Stacks up to date, label-driven use with existing config, Merge Rules, queueing and explanations. If the prototype shows GitHub covers most of this, revisit how much stack machinery v1 needs.

Added from [the stack prototype](05-drive-a-stack.md): an App can enable GitHub's stack auto-merge, and it merges a Stack once it is up to date. It did not update a stale one in the 60 seconds observed. So one option is for Kodiax to keep the Stack up to date and leave the final merge to GitHub.

## Answer

Decided with the user on 2026-12-18.

1. **Kodiax always performs the final merge**, for single PRs and Stacks, and never turns on GitHub's auto-merge. Handing over the merge would save only 4 to 7 REST calls per Stack, while giving up control of timing, queue order and Merge Rules.
2. **All five stack features stay in v1**: keeping Stacks up to date, labels and existing Kodiak Config working on Stacks, Merge Rules on every PR, one queue shared with single PRs, and explaining why a Stack is stuck. The last four are the lasting reasons for Kodiax. GitHub could add Stack updating itself, so that part must stay replaceable, with nothing else depending on how it works.
3. **Only Kodiax's labels and config request a merge.** Who or what added a label does not matter. GitHub's auto-merge button is not a request, and Kodiax never turns it off. If a Stack has both, Kodiax works as normal, accepts that GitHub may merge first, and records that in the Decision.
4. **The team's risk labels must work in v1 from their existing Kodiak Config.** This is parity, not Merge Rules. Kodiax's approval goes only to a PR that itself carries a listed label, never to the rest of its Stack.

**How the risk labels work today** (from the team's Kodiak Config and the user's description)

| Label | Kodiak approves | Requests a merge |
|---|---|---|
| risk-0 | Yes | Yes, the label is also an Automerge Label |
| risk-1 | Yes | No, someone adds `automerge` |
| risk-3/4 | No | No, someone adds `automerge`; usually 2 or 3 people approve |

The counts come from GitHub's settings, not Kodiak. The numbers fit two required approvals on `main`, but that setting was not checked. Nor was what risk-2 needs, what enforces a third approval, or what adds the risk labels. Label Rules come after v1, so whatever adds them must keep running at cutover.
