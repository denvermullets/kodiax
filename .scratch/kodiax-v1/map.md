# Map: Kodiax v1 spec

Label: wayfinder:map

## Destination

A build-ready spec for Kodiax v1: a self-hosted GitHub App in Elixir that can replace Kodiak on a repo without config or label edits, and that merges stacked pull requests. It covers the parity matrix, stack behaviour, extensions, architecture and cutover. No production code is written on this map.

## Notes

- Skills: `grilling` and `domain-modeling` for every grilling ticket. Use the vocabulary in [GLOSSARY.md](../../GLOSSARY.md).
- **Do not open Kodiak's source.** See [Clean rebuild, not a port of Kodiak](../../docs/adr/0001-clean-rebuild-of-kodiak.md). Its public docs (kodiakhq.com/docs) are fine.
- **Never commit or push unless the user asks in that message.** This overrides the wayfinder skill's research branches: findings go in `research/` beside this map.
- Settled while charting:
  - Parity means the same merge, update and approve decisions for any valid Kodiak Config, deprecated options included. Status wording and Kodiak's bugs need not match. Intentional differences are listed.
  - Cutover is per repo: uninstall Kodiak, install Kodiax, starting with small repos. The two never run on the same repo, so there is no dry-run mode. Queues are rebuilt from open pull requests: the labelled ones, or all of them where a repo sets `merge.require_automerge_label = false`.
  - Kodiax reads a Kodiak Config in place, and the same content also works pasted into `.kodiax.toml`.
  - Native Stacks come first; Inferred Stacks are the second case.
  - The Automerge Label covers only its own pull request. A separate Whole-Stack Label covers the Stack.
  - v1 gaps beyond stacks: rebase updates and "why is this stuck" reporting. v1 stores Decision history so a later web UI has data.
  - Merge Rules combine author or team rules with repo-defined conditions. Personal merge preferences are excluded.
  - Label Rules are designed on this map but built after v1.
- Environment: github.com. The PoC runs on a laptop against the user's personal repo with a temporary GitHub App. The eventual company has about 50 engineers and 50+ repos, with a handful very active. Stacks are made through the gh CLI or the web interface. Merge queue use is unknown, probably none.

## Decisions so far

<!-- one line per closed ticket -->

- [Kodiak's documented behaviour baseline](issues/02-kodiak-documented-behaviour.md): every documented config key is in a parity matrix; 22 behaviours the docs leave unclear need observing or deciding.
- [What GitHub's stack APIs let an App do](issues/01-github-stack-api.md): native stacks are generally available, and Apps can read, create and merge them, but there is no documented API for "Rebase stack"; GitHub is also rolling out its own stack auto-merge.
- [What existing GitHub labelling options miss](issues/03-labelling-landscape.md): existing tools handle path, author and size labels well; the openings for Label Rules are org-wide config, stack position, labels that track PR state, and explaining why a label was applied.

## Not yet specified

- **Failure and recovery**: restarts mid-merge, missed or duplicate webhooks, GitHub outages. Depends on the queue model and runtime architecture.
- **API budget on very active repos**: whether rate limits shape the design. Depends on what the stack prototype shows each merge costs.
- **Proving parity**: how we check the documented behaviour without Kodiak's tests. Depends on the parity boundaries.
- **Move from PoC to company use**: app ownership, permissions, secrets, hosting, security review, order of repos.
- **GitHub merge queue repos**: how much support v1 needs. Kodiak's changelog lists support for adding pull requests to it, so parity has a claim here. Depends on whether the company uses it and how it treats stacks.

## Out of scope

- **Billing and a public hosted service**: this is an internal tool.
- **Web UI design and build**: v2. Only the Decision history it needs is on this map.
- **Merge trains or batching, merge windows and freezes, dependency rules by package name**: deferred beyond v1.
