# Design overview

Relic Zero is intentionally a tiny social chain.

One participant receives one private capability. They use it once, add one public touch, and receive the next private capability to pass manually.

The public state is event-sourced:

- public touches are append-only;
- the visible relic state is derived by replay;
- the relay adds no invitation fields to public history (names and messages remain public input);
- the active invitation is represented by its hash;
- consuming the old capability happens before the next one is issued.

Persistence, moderation, rendering, and UI are outside this public repository. This repo keeps the relay contract small enough to inspect in one sitting. Its state and replay protection belong to a single in-memory instance; resetting it with the same secret recreates its initial invitation.
