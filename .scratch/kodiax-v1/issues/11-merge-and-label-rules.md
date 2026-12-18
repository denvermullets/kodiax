# The shape of Merge Rules and Label Rules

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 03, 06

## Question

What conditions and requirements can Merge Rules express, and how are they written in `.kodiax.toml`? Label Rules should share the conditions. Cover authors, teams, paths and stack position; how several matching rules combine; whether rules apply per PR or across a Stack; who may change them; and which Merge Rules ship in v1.

Added from [the GitHub auto-merge decision](15-value-over-github-auto-merge.md):

- GitHub's auto-merge and manual merges can skip Merge Rules. Decide whether Kodiax publishes a required check to prevent that.
- The team's risk labels need no Merge Rules: the Kodiak Config and GitHub's required approvals cover them.
