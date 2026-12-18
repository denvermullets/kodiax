# Kodiak's documented behaviour baseline

Map: [Kodiax v1 spec](../map.md)
Type: research
Status: resolved
Blocked by: none

## Question

What does Kodiak's public documentation promise, as a parity matrix we can make decisions against?

Use kodiakhq.com/docs only. Do not open Kodiak's source code or tests. For every config key, record type, default, deprecation and documented effect. Also cover config file locations and fallback, label overrides, queue behaviour, GitHub permissions and events, and troubleshooting guidance. List what the docs leave ambiguous, as behaviours to observe. Describe behaviour in our own words.

## Answer

Kodiak's docs give a full config reference (38 keys including `version`, with type, default and deprecation), plus config locations with an org-level `.github` repo fallback, one label override (`merge.method`), a per-repo first-come-first-served queue with lazy updates, the GitHub App permissions, six webhook events (listed on the self-hosting page), and troubleshooting. The docs leave 22 behaviours to settle by observation, notably precedence rules, which events re-trigger evaluation, and what branch-protection "passing" means. Full matrix: [kodiak-documented-behaviour.md](../research/kodiak-documented-behaviour.md).
