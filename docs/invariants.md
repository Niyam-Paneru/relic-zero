# Invariants

1. **After seeding and each successful claim, exactly one invitation is active in the instance.**
2. **A capability can be consumed at most once within that intact in-memory instance.**
3. **The relay does not add invitation fields to public history. Caller-supplied names and messages are public.**
4. **The old capability is consumed before the next one is issued.**
5. **Visible relic state is derived from append-only touches.**
6. **Only permitted actions and bounded primitive-string public text are accepted.**
7. **Forwarding remains manual.**

The panda may be unserious. The state transition is not.
