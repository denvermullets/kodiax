# The Elixir runtime and storage shape

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 09, 13

## Question

What runs, and where does the state live? Decide process structure, what guarantees one merge at a time per target branch, whether Postgres alone is enough for queue, jobs and history, whether Phoenix is in v1, and how the GitHub client is isolated for testing. It must run on one laptop for the PoC and leave room for the company's active repos.

Added from [the parity decision](07-parity-boundaries.md): decide which webhook actions trigger evaluation and whether anything polls. The docs do not say what Kodiak does.

Added from [the config decision](06-config-resolution.md):

- Config is read per base branch, and may come from the org's `.github` repo. Decide how changes to either are noticed and which open PRs are evaluated again.

Added from [the queue decision](09-queue-model.md): the time an entry became eligible must survive a restart, and so should which entry is at the Front and which of its PRs are included. The 10-minute and 60-minute limits need timers that survive a restart too.

Added from [the rules decision](11-merge-and-label-rules.md): reviews, labels, pushes and checks all change whether a rule is met, and so does team membership, which can change with no activity on the PR. Decide how each is noticed and how long team membership may be cached. `kodiax/merge-rules` must also be published on PRs nobody has asked to merge, which adds to the API budget.
