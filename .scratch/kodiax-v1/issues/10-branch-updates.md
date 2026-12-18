# When and how branches are updated

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 05, 07

## Question

When does Kodiax update a branch, and by merge or by rebase, for single PRs and for Stacks? Cover the config for rebase updates, the effect on approvals and signed commits, CI cost, branches someone is still pushing to, and what we do if GitHub offers no supported way to rebase a Stack.

Added from [the stack prototype](05-drive-a-stack.md): GitHub does offer a way to rebase a Stack, but it is not documented for Stacks. Approvals survive it; verified commit signatures do not. Decide what Kodiax does on repos that require signed commits, after testing one.

Added from [the parity decision](07-parity-boundaries.md): the docs do not say whether Kodiak waits for new checks after an update, or what it does when an update fails or a check never starts. Decide each.
