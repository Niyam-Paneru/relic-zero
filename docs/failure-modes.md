# Failure modes

## Invite replay
The same capability is submitted twice. Response: reject after first consumption.

## Wrong invite
A token does not hash to the active capability. Response: reject without changing state.

## Public history leaks the private capability
The relay stores only public touch fields, but a participant can still paste an invite into a name or message. There is no automatic redaction in this core; an application must keep private handoff separate from public text.

## State is reset with the same secret
The same initial invitation is derived again. Replay protection does not survive discarded state; a persistent application needs durable consumption records and an explicit recovery design.

## Two sources of truth diverge
A stored counter disagrees with the event history. Response: derive visible state by replaying touches.

## Invalid public action
A participant submits something other than bless/corrupt. Response: reject before mutation.

## Reentrant input conversion
An object tries to claim the same invite from a string-conversion hook while an outer claim is being prepared. Response: require primitive strings without coercion, and finish reading/normalizing inputs before checking the current invitation. A nested claim from an argument-property getter makes the outer invitation stale.

## Automatic forwarding appears
The system starts messaging the next participant itself. Response: keep handoff manual; custody is part of the experiment.
