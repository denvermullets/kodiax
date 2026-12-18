# How config files are found and combined

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 02

## Question

Which file wins when a repo has both a Kodiak Config and `.kodiax.toml`: does one replace the other entirely, or do they overlay? Include the org-level fallback, unknown or misspelled keys, invalid files, and whether a config change in a pull request affects that pull request.

Leading idea: `.kodiax.toml` is a superset of Kodiak's format and replaces the Kodiak Config entirely, so settings never mix invisibly.
