# Sandbox setup: GitHub App and repo

Ticket: [Set up a temporary GitHub App and sandbox repo](../.scratch/kodiax-v1/issues/04-sandbox-app-and-repo.md)

Never put the private key or webhook secret in this repo or in chat. Both live in `~/.config/kodiax/`.

## 1. Create the sandbox repo

At https://github.com/new:

- [ ] Name: `kodiax`, on your personal account
- [ ] **Public**, because branch rules on private repos need a paid plan
- [ ] Tick **Add a README**, so `main` exists

## 2. Register the App

- [ ] Create the webhook secret (this also copies it to the clipboard):

```sh
mkdir -p ~/.config/kodiax && chmod 700 ~/.config/kodiax
(umask 077; openssl rand -hex 32 > ~/.config/kodiax/webhook-secret)
pbcopy < ~/.config/kodiax/webhook-secret
```

- [ ] Open this link, which should pre-fill most of the form:

https://github.com/settings/apps/new?name=kodiax&url=https://github.com&public=false&webhook_active=true&contents=write&pull_requests=write&checks=read&statuses=read&metadata=read&events[]=pull_request&events[]=pull_request_review&events[]=check_run&events[]=check_suite&events[]=status&events[]=push

- [ ] Check the form against this table, then create the App:

| Field | Value |
|---|---|
| Name | `kodiax` (names are unique across GitHub; if it's taken, use another) |
| Homepage URL | anything, e.g. `https://github.com` |
| Callback URL, OAuth, Setup URL | leave blank or off |
| Webhook | Active |
| Webhook URL | `https://<your ngrok domain>/webhooks` (domain: https://dashboard.ngrok.com/domains) |
| Webhook secret | paste from the clipboard |
| **Read and write** permissions | Contents, Pull requests |
| **Read-only** permissions | Checks, Commit statuses, Metadata |
| Events | Pull request, Pull request review, Check run, Check suite, Status, Push |
| Where can it be installed | Only on this account |

Nothing needs to be listening on the webhook URL yet. Failed deliveries are fine for now.

- [ ] Note the **App ID**
- [ ] Click **Generate a private key**, then move the download (adjust the name if the App isn't called `kodiax`):

```sh
mv ~/Downloads/kodiax.*.private-key.pem ~/.config/kodiax/private-key.pem
chmod 600 ~/.config/kodiax/private-key.pem
```

- [ ] Click **Install App**, choose your account, then **Only select repositories** and `kodiax`

## 3. Log in to `gh`

Needed to add the test workflow and branch rules, which the App can't do.

- [ ] Run in a normal terminal:

```sh
mise x gh@2.65.0 -- gh auth login --hostname github.com --web --scopes workflow --git-protocol ssh --skip-ssh-key
```

## 4. Send Claude

- [ ] App ID
- [ ] Repo `owner/name`
- [ ] ngrok domain

## What Claude does next

1. Adds a small CI check to the sandbox repo.
2. Requires that check and up-to-date branches on `main`.
3. Creates a three-PR Native Stack, opened by the App so you can approve the PRs.
4. Confirms the App's installation token can read the stack, which resolves the ticket.
