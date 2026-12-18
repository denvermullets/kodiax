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
- [Set up a temporary GitHub App and sandbox repo](issues/04-sandbox-app-and-repo.md): the App can create and read a Native Stack in `denvermullets/kodiax` with only Contents and Pull requests write; a three-PR sample stack is ready for the prototype.
- [Can an App drive a Native Stack to merge?](issues/05-drive-a-stack.md): yes; the App rebases each PR bottom-up through GraphQL, then merges with `merge-async`, and approvals survive. GitHub's own stack auto-merge works for Apps but was not seen updating a stale Stack.
- [What Kodiax adds over GitHub's own stack auto-merge](issues/15-value-over-github-auto-merge.md): Kodiax always does the final merge and never uses GitHub's auto-merge; only its own labels and config request one; all five stack features stay in v1, and the team's risk labels work through parity.
- [How labels and readiness work across a Stack](issues/08-stack-merge-semantics.md): every PR that would land must be requested and ready; Automerge Labels land ready PRs from the bottom, while a Whole-Stack Label waits and lands the whole Stack together.
- [Where v1 intentionally differs from Kodiak](issues/07-parity-boundaries.md): every documented key is supported; the differences are rulesets counting as protection, `risk-0` surviving a conflict, checking before disabling after a server error, no `rebase_fast_forward` on Native Stacks, and no GitHub merge queue.
- [How config files are found and combined](issues/06-config-resolution.md): one file applies and nothing overlays: `.kodiax.toml`, then the Kodiak Config, then the Org Config; it is read from the base branch, or the trunk for a Stack, and an invalid file stops Kodiax until fixed.
- [When and how branches are updated](issues/10-branch-updates.md): as late as possible and with merge commits by default, for single PRs and Stacks alike; `update.method = "rebase"` is the opt-in, and cannot be used where signed commits are required.
- [How the queue orders PRs and Stacks](issues/09-queue-model.md): one Queue per target branch, ordered by when each entry became eligible; a Stack takes one place, the Front holds only on strict trunks, and anything that drops out rejoins at the back.
- [Is one Queue Entry per CI run fast enough?](issues/17-queue-throughput.md): accepted for v1 without measuring; batching is reconsidered later if a Queue cannot keep up.
- [The shape of Merge Rules and Label Rules](issues/11-merge-and-label-rules.md): rules match on author, team, paths, labels, target branch or being in a Stack, and only add requirements, judged per PR; a separate `kodiax/merge-rules` check lets GitHub enforce them; Label Rules share the conditions and come after v1.
- [Does v1 support Inferred Stacks?](issues/12-inferred-stacks.md): only by promotion; a Whole-Stack Label links the chain into a Native Stack straight away, and without one Kodiax explains the unlinked chain and merges only its bottom PR.
- [What a Decision records and how it is shown](issues/13-decision-history.md): a `kodiax` check on every open PR lists all blockers, Queue position, the Stack and recent activity; comments only for conflicts and `kodiax:disabled`; Decisions are stored per PR, on change, for 12 months.
- [The Elixir runtime and storage shape](issues/14-runtime-architecture.md): one Phoenix JSON app with all state and jobs in Postgres; webhooks are hints backed by a 15-minute sweep, a database constraint allows one merge per Queue, and decision logic is pure so it can be tested without GitHub.
- [How we prove parity without Kodiak's tests](issues/16-proving-parity.md): Parity Cases cover every key, choice and intentional difference; testing a live Kodiak is put off unless a report gives a reason; each repo gets a read-only report before cutover, and a wrong merge or approval sends it back to Kodiak.
- [What Kodiax does when something fails](issues/18-failure-and-recovery.md): when unsure it does not merge; an unknown merge is never resent, time limits restart after an outage, and Queues are rebuilt from GitHub; the PoC has logs and a health endpoint, and stopping the server stops merging.

## Not yet specified

Nothing. The way to the v1 spec is clear.

## Out of scope

- **Move from PoC to company use**: not a concern while this is a PoC. Notes for when it is: app ownership, permissions, secrets, hosting, security review, order of repos. Merge Rules that name teams also need permission to read org members, and an organisation to test in. Publishing checks needs Checks write, which the sandbox App lacks. [The runtime decision](issues/14-runtime-architecture.md) adds read access to Administration and Commit statuses. Each repo's cutover must remove any required Kodiak check. [The proving-parity decision](issues/16-proving-parity.md) sets the gates and when a repo goes back; still open are the steps for going back, such as required Kodiax checks and leftover `kodiax:disabled` labels, and what GitHub access the report needs. [The failure decision](issues/18-failure-and-recovery.md) postpones to here: rate-limit budgets and check batching, backups and restoring, a pause command, releasing a blocked Queue by hand, and alerts.
- **Testing a live Kodiak**: not important right now. [What a live Kodiak does in four unclear cases](issues/20-observe-live-kodiak.md) is closed without the sandbox test; it keeps the cautious readings, and has a checklist if a repo's report shows a surprise.
- **Measuring GitHub's limit on publishing checks**: not a concern for the PoC. [Do two checks on every PR fit GitHub's limits?](issues/19-check-publishing-limits.md) is closed unanswered; ask again before company use.
- **Stuck alerts**: v2. [The check](issues/13-decision-history.md) shows how long a PR has waited, and the stored time lets v2 add alerts.
- **Billing and a public hosted service**: this is an internal tool.
- **Web UI design and build**: v2. The user expects a React frontend. Only the Decision history it needs is on this map.
- **Merge trains or batching, merge windows and freezes, dependency rules by package name**: deferred beyond v1. Reconsider batching if [one entry per CI run](issues/17-queue-throughput.md) proves too slow.
- **GitHub merge queue support**: not in v1, as [the parity decision](issues/07-parity-boundaries.md) sets out. Reopen this if a company repo turns out to use it.
