# The Elixir runtime and storage shape

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 09, 13

## Question

What runs, and where does the state live? Decide process structure, what guarantees one merge at a time per target branch, whether Postgres alone is enough for queue, jobs and history, whether Phoenix is in v1, and how the GitHub client is isolated for testing. It must run on one laptop for the PoC and leave room for the company's active repos.

Added from [the parity decision](07-parity-boundaries.md): decide which webhook actions trigger evaluation and whether anything polls. The docs do not say what Kodiak does.
