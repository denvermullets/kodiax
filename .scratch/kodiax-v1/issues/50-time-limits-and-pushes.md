# 50: 60-minute limit, pushes at the Front and outside merges

Spec: [Kodiax v1](../spec.md) (Queue)
Type: task
Status: ready-for-agent
Blocked by: 45

## What to build

Stuck CI or new commits cannot block the Queue, while merges made outside Kodiax do not cost anyone their place.

## Acceptance criteria

- [ ] `merge.checks_timeout_minutes` defaults to 60, applies per CI run, and works only in `.kodiax.toml`
- [ ] At the limit, the entry goes to the back and the check names what was running; with nothing else waiting, it stays
- [ ] A push at the Front sends the entry to the back; a waiting entry keeps its place if still eligible
- [ ] Kodiax's own updates do not count as pushes
- [ ] If the trunk moves from outside, the Front stays, updates again and gets a fresh limit, with no retry limit
- [ ] If that keeps happening, the check says merges outside Kodiax are the cause
- [ ] The deadline is stored and survives a restart

## Blocked by

- 45: Update the Front with a merge commit

## Background

[T09](09-queue-model.md)
