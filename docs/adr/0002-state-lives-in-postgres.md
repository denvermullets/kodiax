# State lives in Postgres, not in processes

Kodiax keeps Queues, timers, pending actions and Decisions in Postgres, and runs its work as Oban jobs. Elixir would normally suggest one long-lived process per Queue. We chose the database because Kodiax must never merge twice or lose a Queue's order across a restart, and two copies of a process can exist briefly during a deploy.

Webhooks are only hints that something changed. Kodiax reads current state from GitHub before deciding, because deliveries can be missed and GitHub does not retry them automatically. Each merge is recorded before it is sent, and a database constraint allows one unfinished merge per Queue.

## Considered Options

- **One process per Queue, with saved copies**: simple to follow, but recovery and overlapping deploys need extra coordination, and the saved copy can disagree with memory.
- **Deciding from webhook contents**: uses fewer API calls, but a missed or late delivery gives a wrong answer.

## Consequences

- Every evaluation costs API calls, so they are combined and budgeted per installation.
- After a crash, an unfinished action is checked against GitHub before anything else happens in that Queue.
- Memory holds only caches that can be lost.
