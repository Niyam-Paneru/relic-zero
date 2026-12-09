# Security boundary

This repository is an experimental public core, **not a formally audited security protocol** and not a claim of production security.

It contains no production secret, live invitation token, database, moderation console, analytics identity, deployment credential, or private UI/persistence implementation.

What this slice demonstrates:
- the relay does not add invitation fields to public history;
- the active capability is represented by a hash;
- a consumed capability is rejected on replay;
- the old capability is consumed before the next one is issued;
- public action/text inputs are bounded before mutation.

Names and messages are caller-supplied public text. The relay does not detect or redact a capability pasted into those fields. Treat only the dedicated `nextInvite` response as private; do not publish it as a message or name.

Invitations, names, and messages must be primitive strings. The relay rejects objects instead of invoking their string-conversion hooks. Argument-property getters can still execute caller code while inputs are read. All input reading and normalization precede the active-invitation check: if a getter makes a nested valid claim, the outer call's consumed invitation is rejected. The relay does not undo arbitrary side effects inside caller-supplied getters.

Replay protection applies to one intact in-memory instance. Restarting with the same secret recreates the same initial invitation, because token derivation is deterministic. There is no cross-instance identity, persistent consumption record, or reset protection here.

A production implementation would additionally need atomic persistence/transactions, concurrency handling, secure secret storage and rotation, rate limiting, abuse controls, durable audit/monitoring, and recovery behavior appropriate to its threat model.
