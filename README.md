# Relic Zero

A tiny turn-taking game in JavaScript. One player gets an invitation, leaves a mark on a shared panda, and passes a new invitation to the next player. The public history is the scorecard.

## Pass the panda locally

With Git and Node.js 20+, run the two-player example.

```sh
git clone https://github.com/Niyam-Paneru/relic-zero.git
cd relic-zero
node examples/pass-the-relic.mjs
```

Ada waters the bamboo. Lin installs printer drivers. The [example](examples/pass-the-relic.mjs) counts those as one blessing and one corruption, then tries to use Ada’s spent invitation.

```text
Evolution: {"touches":2,"bless":1,"corrupt":1,"balance":0}
Original invitation: invite_invalid_or_already_used
```

## How a turn works

1. `seed()` creates the first private invitation.
2. `claim()` validates the invitation, the action and the public message, consumes the invitation and appends a touch.
3. The caller receives the next invitation separately. `publicHistory()` returns copies of the visible touches, and `evolution()` derives the score from those touches.

Names and messages are public. Keep the next invitation in the handoff. This is an in-memory game core. Starting another instance with the same secret reproduces its first invitation, so the example generates a fresh random secret for each run.

Run `npm test` from the repository root. [Relay](src/relay.js) · [Score calculation](src/evolution.js) · [Verification](docs/verification.md) · [Security boundary](SECURITY.md)
