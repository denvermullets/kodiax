# How config files are found and combined

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: resolved
Blocked by: 02

## Question

Which file wins when a repo has both a Kodiak Config and `.kodiax.toml`: does one replace the other entirely, or do they overlay? Include the org-level fallback, unknown or misspelled keys, invalid files, and whether a config change in a pull request affects that pull request.

Leading idea: `.kodiax.toml` is a superset of Kodiak's format and replaces the Kodiak Config entirely, so settings never mix invisibly.

## Answer

Decided with the user on 2026-12-18. One file explains every merge: config files replace each other and never overlay.

**Which file applies**, first match wins:

1. `.kodiax.toml` in the repo
2. the repo's Kodiak Config
3. the Org Config: the same lookup in the org's `.github` repo, on its default branch, with Kodiax installed there
4. nothing: Kodiax does nothing and posts nothing. An unreadable `.github` repo counts as no Org Config

So a repo's Kodiak Config beats an Org Config written as `.kodiax.toml`. The check says which file was used.

**Details**

- **Format**: `.kodiax.toml` accepts every Kodiak key plus Kodiax's own, and needs `version = 1`.
- **Locations**: the repo root or `.github/`, for either name. Two copies of the same name that differ are a configuration error naming both. Identical copies are fine.
- **Branch**: the PR's base branch, as Kodiak documents. For a Stack, the trunk, for every PR in it.
- **A PR that changes the config**: the change applies only after landing. Kodiax checks the proposed file, reports problems on that PR, and does not merge a PR that would leave the config invalid. A person still can.
- **Invalid config** (broken TOML, a wrong type or a bad `version`): no merging, updating or approving for the PRs it covers, with the error on their checks. There is no fallback to another file, the Org Config or the last valid version. A person merges the fix by hand.
- **Unknown keys**: a warning in a Kodiak Config, an error suggesting the closest key in `.kodiax.toml`. Kodiax-only keys in a Kodiak Config count as unknown. So a stray key must be removed when pasting a Kodiak Config into `.kodiax.toml`.
- **Org rules a repo cannot switch off**: not in v1. GitHub's org rulesets cover requirements every repo must meet. Merge Rules that GitHub cannot express are copied into each repo. A separate org section could be added later without changing existing files.

**Where Kodiak's docs are silent**: which of the two locations wins, unknown keys, whether an invalid config stops merging, and whether a PR's own config change affects it. The choices above are Kodiax's own and belong in the spec's parity list.

## Comments

**2026-12-18: grilling round 1, decided.** The user accepted all seven recommendations.

Facts from Kodiak's public docs: config is read from the PR's base branch (changelog 0.41.0). The org's `.github` repo is used when a repo has no config, and Kodiak must be installed there. Not documented: which of the two file locations wins, how unknown keys are treated, and whether an invalid file stops merging.

1. **Both files**: `.kodiax.toml` replaces the Kodiak Config entirely, and the check says which file was used. It accepts every Kodiak key plus Kodiax's own, and needs `version = 1`.
2. **Locations**: repo root or `.github/`, for either name. Two copies of the same name that differ are a configuration error naming both; identical copies are fine.
3. **Branch**: the PR's base branch. For a Stack, the trunk, for every PR in it.
4. **A PR that changes the config**: the change applies only after landing. Kodiax checks the proposed file, reports problems on that PR, and does not merge a PR that would leave the config invalid.
5. **Invalid config on the branch**: no merging, updating or approving for PRs targeting it, with the error on their checks. No fallback to another file, the org config or the last valid version.
6. **Unknown keys**: a warning in a Kodiak Config, an error with a suggestion in `.kodiax.toml`. Kodiax-only keys in a Kodiak Config count as unknown.
7. **Org fallback**: only when the repo has no config of either name, and then replaced entirely by any repo file. Read from the `.github` repo's default branch, with 1, 2, 5 and 6 applying. No config anywhere, or an unreadable `.github` repo: do nothing and post nothing.

**2026-12-18: grilling round 2, decided.** The user accepted the recommendation on question 8: no org rules that override a repo's own config in v1.
