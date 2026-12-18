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

**Promotion**:
Kodiax turning an Inferred Stack into a Native Stack by asking GitHub to record it.
_Avoid_: Conversion, linking, adoption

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
Conditions on a pull request paired with extra requirements it must meet before merging when they match. It can add to GitHub's protections but never loosen them.
_Avoid_: Extra check, custom check, policy

**Label Rule**:
Conditions on a pull request paired with labels Kodiax keeps on it while they match.
_Avoid_: Auto label, labeler

**Decision**:
What Kodiax concluded about, or did to, one pull request at a point in time, together with the reason.
_Avoid_: Evaluation result, status

**Parity Case**:
A described pull request situation and the Decision expected for it, used to show that Kodiax decides as intended where Kodiak's behaviour is the reference.
_Avoid_: Kodiak test, golden test

**Kodiak Config**:
A configuration file written for Kodiak, which Kodiax reads without edits.
_Avoid_: Legacy config, old config

**Org Config**:
A configuration file in the organisation's `.github` repository, used only by repositories that have no configuration file of their own.
_Avoid_: Global config, default config, shared config

**Queue**:
The ordered line of Queue Entries waiting to merge into one target branch of one repository.
_Avoid_: Merge queue (GitHub's own feature), merge train

**Queue Entry**:
One place in a Queue, held by a single pull request or by a whole Stack.
_Avoid_: Queue item, job, slot

**Front**:
The Queue Entry that Kodiax is currently bringing up to date and merging.
_Avoid_: Head (a pull request's source branch), active PR
