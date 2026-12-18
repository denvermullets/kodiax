# 26: Merge one labelled PR on real GitHub

Spec: [Kodiax v1](../spec.md) (GitHub App access, Modules)
Type: task
Status: ready-for-agent
Blocked by: 21, 25

## What to build

Labelling a ready pull request in the sandbox repo makes Kodiax, running on a laptop, merge it.

## Acceptance criteria

- [ ] The real GitHub implementation authenticates as the App and renews installation tokens
- [ ] Credentials are read from outside the repo and never logged
- [ ] Webhooks arrive through the tunnel and pass the signature check
- [ ] A labelled, ready PR on a disposable sandbox branch is merged, and its Decision is stored
- [ ] Events from any repo other than the sandbox are ignored for now
- [ ] The steps to repeat the demonstration are written down

## Blocked by

- 21: Give the sandbox App its missing access
- 25: Merge one labelled PR, never twice

## Background

[T04](04-sandbox-app-and-repo.md), [T05](05-drive-a-stack.md)
