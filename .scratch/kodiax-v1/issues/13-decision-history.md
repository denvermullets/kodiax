# What a Decision records and how it is shown

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 07, 08

## Question

What does Kodiax store for each Decision, for how long, and how does it answer "why is this stuck" on GitHub before a web UI exists? Cover the check's name and content, Stack-wide explanations, when a comment is justified, stuck alerts, and what the v2 UI will need.

Added from [the Stack label decision](08-stack-merge-semantics.md):

- Decisions must be able to say which other PR in the Stack is being waited on, which GitHub setting prevents a single merge, and that a label was removed after the merge was sent.

Added from [the parity decision](07-parity-boundaries.md): cover whether drafts get a message. Also, branch protection may require Kodiak's own check by name, which would block every PR after cutover unless that rule is changed. Find out whether any repo does this.
