# 56: Wait out outages and rate limits

Spec: [Kodiax v1](../spec.md) (Acting and recovering)
Type: task
Status: ready-for-agent
Blocked by: 46, 50, 53

## What to build

After a GitHub outage or a sleeping laptop, Kodiax carries on where it was, with nobody losing their place.

## Acceptance criteria

- [ ] While GitHub cannot be read, nothing merges and no Queue changes order
- [ ] On recovery the normal startup sweep runs
- [ ] The 10- and 60-minute limits restart from zero after an outage or restart
- [ ] When rate limited, Kodiax waits as long as GitHub says, or at least a minute if it does not say
- [ ] An outage does not count towards the retries that mark a PR as broken

## Blocked by

- 46: Handle failed updates and checks that never start
- 50: 60-minute limit, pushes at the Front and outside merges
- 53: Sweep for missed changes and outside merges

## Background

[T18](18-failure-and-recovery.md)
