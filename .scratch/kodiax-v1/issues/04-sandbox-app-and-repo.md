# Set up a temporary GitHub App and sandbox repo

Map: [Kodiax v1 spec](../map.md)
Type: task
Status: resolved
Blocked by: none

## Question

The stack prototype needs a real App token and a real Native Stack. Human steps: register a temporary GitHub App, install it on one personal sandbox repo with required checks and up-to-date branches enabled, and choose a webhook tunnel. The agent prepares a precise checklist first, including the minimum permissions, and can create the sample stacks.

Resolved when an installation token can read a Native Stack in the sandbox. Record where credentials live, never their values.

## Answer

Done on 2026-12-18. An installation token created a three-PR Native Stack and read it back through `GET /repos/denvermullets/kodiax/stacks`.

- **Repo**: [denvermullets/kodiax](https://github.com/denvermullets/kodiax), public. A ruleset on `main` requires the `test` check (GitHub Actions) and up-to-date branches. No approvals are required.
- **App**: `kodiax-athon`, App ID 6285445, installation ID 194533215, owned by the user's personal account.
- **Permissions**: Contents and Pull requests write; Checks, Commit statuses and Metadata read. These were enough to create branches, commits, PRs and the Stack.
- **Events**: check_run, check_suite, pull_request, pull_request_review, push, status.
- **Credentials**: `~/.config/kodiax/private-key.pem` and `~/.config/kodiax/webhook-secret`, outside the repo.
- **Tunnel**: ngrok, `https://unmotionable-semiallegoric-ivey.ngrok-free.dev/webhooks`. Start it with `ngrok http 4000 --url=https://unmotionable-semiallegoric-ivey.ngrok-free.dev`. Webhook delivery has not been tested.
- **Sample Stack**: stack number 4, PRs 1, 2 and 3 from bottom to top, all with `test` passing. The App opened them, so the user can approve them.
- **Helper**: [app-api.sh](../sandbox/app-api.sh) makes tokens limited to this repo.

At the time of checking, the App was installed on all of the account's repos, not just the sandbox. Until that is narrowed, webhooks from other repos will arrive too, so the prototype must ignore every repo except `denvermullets/kodiax`.

Setup steps: [sandbox-setup.md](../../../.notes/sandbox-setup.md).

Commit IDs in this repo are 64 characters long, not 40. Kodiax must not assume a 40-character SHA.
