# Observing a live Kodiak: checklist

For [What a live Kodiak does in four unclear cases](../issues/20-observe-live-kodiak.md). Done by hand in the GitHub web interface. Never install Kodiak on `denvermullets/kodiax`.

## 1. Set up the repo

1. Create a new **public** personal repo with a README, for example `kodiak-observation`.
2. Add these six labels, all lowercase: `merge-exact`, `merge-case`, `block-exact`, `block-case`, `approve-exact`, `approve-case`.
3. Add `.kodiak.toml` to `main`:

   ```toml
   version = 1

   [merge]
   automerge_label = ["merge-exact", "MERGE-CASE"]
   blacklist_labels = ["block-exact", "BLOCK-CASE"]
   blacklist_title_regex = "wip:"
   method = "squash"

   [approve]
   auto_approve_labels = ["approve-exact", "APPROVE-CASE"]
   ```

   The uppercase names are deliberate. GitHub will not allow two labels that differ only by case, so the difference has to be between this file and the repo's labels.
4. In Settings > Branches, add a classic protection rule for `main`: require a pull request, require 1 approval, and dismiss stale approvals when new commits are pushed. Do not require status checks.
5. Install Kodiak from https://github.com/apps/kodiakhq, choosing **Only select repositories** and this repo alone. If installing is refused, stop and note the message.

## 2. Open the test PRs

Each PR adds one new file on its own branch. Set the title and labels **before** pressing Create, so Kodiak never sees a PR without its blocking label. Open A first and check that Kodiak approves and merges it. If it does not, stop: silence on the others would prove nothing.

| PR | Title | Labels | What it shows |
|---|---|---|---|
| A | `control` | `approve-exact`, `merge-exact` | Must be approved and merged |
| B | `control block` | `approve-exact`, `merge-exact`, `block-exact` | Must stay open |
| C | `wip: control title` | `approve-exact`, `merge-exact` | Must stay open |
| D | `middle wip: here` | `approve-exact`, `merge-exact` | Open: matches anywhere. Merged: only at the start |
| E | `WIP: upper` | `approve-exact`, `merge-exact` | Open: pattern ignores case. Merged: case matters |
| F | `merge case` | `approve-exact`, `merge-case` | Merged: Automerge Labels ignore case |
| G | `block case` | `approve-exact`, `merge-exact`, `block-case` | Open: blocking labels ignore case |
| H | `approve case` | `approve-case` | Approved: approval labels ignore case |
| I | `push again` | `approve-exact` | Once approved, push another commit. Is the dismissed approval renewed? |
| J | `draft` (open as a draft) | `approve-exact` | Is it approved as a draft? Then mark it ready: is it approved now? |

## 3. Record the results

Wait about five minutes after A merges before reading silence as "no". For each PR, note whether it was approved, whether it merged, and the text of Kodiak's check. Send the repo's URL and the results can be read from there.

Afterwards, uninstall Kodiak. The repo can be archived.
