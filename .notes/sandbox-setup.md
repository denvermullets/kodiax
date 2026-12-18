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

- [ ] Check the top of the form:

| Field | Value |
|---|---|
| GitHub App name | `kodiax` (names are unique across GitHub; if it's taken, use another) |
| Homepage URL | anything, e.g. `https://github.com` |
| Callback URL, OAuth, Setup URL | leave blank or off |
| Webhook | Active |
| Webhook URL | `https://<your ngrok domain>/webhooks` (domain: https://dashboard.ngrok.com/domains) |
| Webhook secret | paste from the clipboard |

- [ ] **Permissions**: click **Repository permissions** to expand it, and set these five (listed alphabetically, as on GitHub). Leave every other row on "No access":

| Repository permission | Access |
|---|---|
| Checks | Read-only |
| Commit statuses | Read-only |
| Contents | Read and write |
| Metadata | Read-only (mandatory) |
| Pull requests | Read and write |

- [ ] Leave **Organization**, **Account** and **Enterprise permissions** alone. Nothing is needed there.
- [ ] **Subscribe to events** (some events only appear once the permissions above are set). Tick:
  - Check run
  - Check suite
  - Pull request
  - Pull request review
  - Push
  - Status
- [ ] **Where can this GitHub App be installed?** Only on this account
- [ ] Click **Create GitHub App**

Nothing needs to be listening on the webhook URL yet. Failed deliveries are fine for now.

- [ ] Note the **App ID**
- [ ] Click **Generate a private key**, then move the download (adjust the name if the App isn't called `kodiax`):

```sh
mv ~/Downloads/kodiax.*.private-key.pem ~/.config/kodiax/private-key.pem
chmod 600 ~/.config/kodiax/private-key.pem
```

- [ ] Click **Install App**, choose your account, then **Only select repositories** and `kodiax`

## 3. Add the CI check and branch rules

All on github.com; `gh` isn't needed. Do the CI check first, because the rule refers to it.

**CI check**

- [ ] In the `kodiax` repo: **Add file** > **Create new file**
- [ ] Name it `.github/workflows/ci.yml` and paste:

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: echo ok
```

- [ ] Commit directly to `main`
- [ ] Open the **Actions** tab and wait for the run to go green

**Branch rules**

- [ ] **Settings** > **Rules** > **Rulesets** > **New ruleset** > **New branch ruleset**
- [ ] Ruleset name: `main`
- [ ] Enforcement status: **Active**
- [ ] Bypass list: leave empty
- [ ] Target branches: **Add target** > **Include default branch**
- [ ] Tick **Require status checks to pass**, then under it:
  - Tick **Require branches to be up to date before merging**
  - **Add checks**, search for `test`, and select it
- [ ] Leave the other rules as they are, and click **Create**

## 4. Send Claude

- [ ] App ID
- [ ] Repo `owner/name`
- [ ] ngrok domain

## What Claude does next

1. Confirms the App's token works and the branch rules are active.
2. Creates a three-PR Native Stack, opened by the App so you can approve the PRs.
3. Confirms the App's installation token can read the stack, which resolves the ticket.
