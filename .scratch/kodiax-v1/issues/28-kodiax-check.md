# 28: Publish the `kodiax` check with state and title

Spec: [Kodiax v1](../spec.md) (Checks on GitHub)
Type: task
Status: ready-for-agent
Blocked by: 26

## What to build

Every open pull request shows a `kodiax` check whose title says, at a glance, what matters most and who must act.

## Acceptance criteria

- [ ] Running, neutral, failed and success are used as the spec's table sets out
- [ ] Drafts and unrequested PRs get a check too
- [ ] The check is published on the current head commit, and again after a push
- [ ] It is published only when its text changes
- [ ] Events from Kodiax's own checks do not trigger an evaluation
- [ ] It is shown working in the sandbox, and publishing is added to the sandbox suite if that exists by then

## Blocked by

- 26: Merge one labelled PR on real GitHub

## Background

[T13](13-decision-history.md)
