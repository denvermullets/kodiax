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

Added from [the config decision](06-config-resolution.md):

- The check shows which config file was used, configuration errors, and warnings about unknown keys.

Added from [the branch update decision](10-branch-updates.md), the check must explain: a required check that never started, an update that cannot succeed, `update.method = "rebase"` on a trunk that requires signed commits, and that a rebased branch needs syncing locally.

Added from [the queue decision](09-queue-model.md): the check must explain the Queue: what an entry is waiting behind, why it went to the back, which checks hit the time limit, when a Stack is landing in steps, and when merges outside Kodiax keep restarting it.

Added from [the rules decision](11-merge-and-label-rules.md): `kodiax/merge-rules` is a separate check from the one this ticket names. Decisions must record which Merge Rules matched, what each was missing, and anything Kodiax could not read. Settle how the two checks avoid repeating each other.
