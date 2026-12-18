# Kodiax

Kodiax is an internal GitHub App that updates, approves and merges pull requests once they are ready. It understands stacks and accepts existing Kodiak configuration.

## Language

**Stack**:
An ordered chain of open pull requests in one repository, where each pull request targets the branch of the one below it and the bottom one targets the trunk.
_Avoid_: Train, chain, PR tree

**Native Stack**:
A Stack that GitHub itself records and displays as a stack.
_Avoid_: GitHub stack, real stack

**Inferred Stack**:
A Stack recognised only from pull request base and head branches, with no record of it in GitHub.
_Avoid_: Manual stack, fake stack

**Automerge Label**:
A label that asks Kodiax to merge the one pull request carrying it. It says nothing about the other pull requests in a Stack.
_Avoid_: Merge label, ship label

**Whole-Stack Label**:
A label that asks Kodiax to merge every pull request in a Stack together, once all of them are ready. It means the same on any pull request in the Stack and covers ones added later.
_Avoid_: Stack label, merge-all label

**Disabled Label**:
A label that stops Kodiax acting on a pull request until a person removes it.
_Avoid_: Pause label, stop label

**Merge Rule**:
A condition on a pull request paired with extra requirements it must meet before merging. It can add to GitHub's protections but never loosen them.
_Avoid_: Extra check, custom check, policy

**Label Rule**:
A condition on a pull request paired with labels Kodiax applies when it matches.
_Avoid_: Auto label, labeler

**Decision**:
What Kodiax concluded about a pull request at a point in time, together with the reason.
_Avoid_: Evaluation result, status

**Kodiak Config**:
A configuration file written for Kodiak, which Kodiax reads without edits.
_Avoid_: Legacy config, old config
