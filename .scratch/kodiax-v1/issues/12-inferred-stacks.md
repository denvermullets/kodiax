# Does v1 support Inferred Stacks?

Map: [Kodiax v1 spec](../map.md)
Type: grilling
Status: open
Blocked by: 01, 08

## Question

The team makes stacks through the gh CLI or the web interface. If those produce Native Stacks, are Inferred Stacks needed in v1, or can v1 only recognise them and explain why it is waiting? If they are needed, what do we retarget and rebase ourselves?

Added from [the stack API research](../research/github-stack-api.md): `gh stack` creates Native Stacks and the web interface offers to, but plain `gh pr create --base` appears to leave an Inferred Stack. An App can turn one into a Native Stack with `POST /stacks`, so a third option is to promote Inferred Stacks, automatically or on request, instead of rebasing them ourselves.
