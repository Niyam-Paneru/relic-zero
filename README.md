# Relic Zero

One person gets a secret invitation, leaves a mark on a shared relic, and passes the next invitation along.

The relic is a panda. I could have chosen a sensible object, but then we wouldn't be here.

Under the panda is a JavaScript **one-use capability relay**: accept one invite, make one public mark, create the next private invite. The actual game interface isn't part of this repository. For now, the panda is more of a backend engineer than a game character.

**Status: experimental, in-memory relay core.** Node.js 20+, no runtime dependencies, no browser interface, and no durable storage. The public API is small enough to try in a Node prompt.

## Pass the panda locally

From the repository root:

```bash
npm test
node
```

The same two commands work in PowerShell. `npm install` is unnecessary: the test runner and crypto library are built into Node.

Paste this into the Node prompt. The secret is generated for this disposable local session; the code does not contact anyone or print the invitations.

```javascript
const { Relay } = await import("./src/relay.js");
const { randomBytes } = await import("node:crypto");
const relay = new Relay({ secret: randomBytes(32).toString("hex") });

const invite = relay.seed();
const first = relay.claim(invite, {
  actor: "Ada",
  action: "bless",
  message: "Watered the bamboo.",
});
const second = relay.claim(first.nextInvite, {
  actor: "Lin",
  action: "corrupt",
  message: "Installed printer drivers.",
});

console.log(JSON.stringify(relay.evolution()));
try { relay.claim(invite, { actor: "Ada", action: "bless", message: "Again?" }); }
catch (error) { console.log(error.message); }
```

The two `console.log` calls print:

```text
{"touches":2,"bless":1,"corrupt":1,"balance":0}
invite_invalid_or_already_used
```

`second.nextInvite` is now the only valid invitation in this instance. `relay.publicHistory()` returns copies of the two public touches. Exit Node and the in-memory history is gone; there is no saved game hiding behind the panda.

## The panda has rules

| What arrives | What the relay does |
| --- | --- |
| Wrong or reused token | Reject before touching state |
| Unknown action or invalid name/message | Reject before touching state |
| Valid token + action (**bless** or **corrupt**) + valid text | Consume invite and append a bounded public history entry |
| Accepted claim | Derive the next private invite with HMAC and store its hash |
| Public history replay | Recompute the visible evolution instead of trusting a drifting counter |

The **plain next invite** is returned separately for manual handoff. The relay adds no invitation field to public history; names and messages are public, so a participant must not paste an invite into either. Replay an invitation in the same relay instance and it is refused. The panda has very little to say about second chances.

```mermaid
flowchart TD
    A["Private invite and public touch"] --> B{"Valid action, invite and text?"}
    B -->|No| C["Reject without mutation"]
    B -->|Yes| D["Consume invite and append touch"]
    D --> E["Return next private invite"]
    D --> F["evolution() replays public history"]
```

The invitation, name (`actor`), and message must be primitive strings. Numbers, arrays, boxed strings, and objects are rejected without implicit string conversion. The action must be exactly `bless` or `corrupt`.

Names and messages are normalized with NFKC, trimmed, and have whitespace collapsed. Their bounds are 1–24 and 1–80 JavaScript string units (`String.length`) respectively; this is not a count of visible characters or a moderation system.

Start at [relay.js](src/relay.js) for the mutation order, [tokens.js](src/tokens.js) for derivation, [evolution.js](src/evolution.js) for replay, and [tests](test/) for rejection and replay behavior.

## Things the panda cannot protect

This is **in-memory proof-of-rule code, not an audited security product**. A public game would still need atomic durable storage, concurrent-claim handling, moderation, rate limits, and real secret management.

Invitations are deterministic for a given secret and history. Starting another instance with the same secret recreates its initial invitation; the code does not provide replay protection across lost or reset state. The demo uses a fresh random secret each time for that reason.

As the [provenance notes](PROVENANCE.md) put it: the panda, regrettably, contributed no code review.

[Security boundaries](SECURITY.md) · [verification](docs/verification.md).
