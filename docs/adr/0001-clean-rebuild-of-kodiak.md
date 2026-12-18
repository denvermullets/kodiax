# Clean rebuild, not a port of Kodiak

Kodiax is a private, internal tool that reimagines Kodiak, which is licensed AGPL-3.0. We do not copy or translate Kodiak's code, tests or message text, because we are not sure AGPL terms fit our corporate structure. Compatibility comes from Kodiak's public documentation, its configuration key names and its observed behaviour.

## Considered Options

- **License Kodiax under AGPL-3.0 and port the logic and tests**: the fastest route to parity, rejected because of the licensing uncertainty.

## Consequences

- People and agents working on Kodiax do not open Kodiak's source. Parity cases are written from scratch.
- The charting session on 2026-12-18 did read Kodiak's source, before this decision was made. The local copy was deleted, and the parity baseline is being researched separately from public docs.
- This is an engineering precaution, not legal advice. Legal has not reviewed it.
