# 78: Report config problems and differences for a repo

Spec: [Kodiax v1](../spec.md) (Testing Decisions, Parity)
Type: task
Status: ready-for-agent
Blocked by: 32, 35, 40

## What to build

Before cutover, a person can run one command with their own GitHub access and see whether a repo is ready for Kodiax.

## Acceptance criteria

- [ ] It lists the config used, errors and unknown keys
- [ ] It lists the intentional differences that affect this repo
- [ ] It lists any required Kodiak check and any merge queue
- [ ] It works while Kodiak is installed and Kodiax is not
- [ ] It writes nothing to GitHub; a test fails on any write
- [ ] It says what it could not read with that person's access
- [ ] The GitHub access it needs is documented

## Blocked by

- 32: Fall back to the Org Config
- 35: Protections, rulesets, review and check settings
- 40: Handle conflicts, keeping `risk-0`

## Background

[T16](16-proving-parity.md)
