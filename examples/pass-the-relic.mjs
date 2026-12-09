import { randomBytes } from "node:crypto";
import { Relay } from "../src/relay.js";

const relay = new Relay({ secret: randomBytes(32).toString("hex") });
const invitation = relay.seed();
const first = relay.claim(invitation, {
  actor: "Ada",
  action: "bless",
  message: "Watered the bamboo.",
});
relay.claim(first.nextInvite, {
  actor: "Lin",
  action: "corrupt",
  message: "Installed printer drivers.",
});

for (const touch of relay.publicHistory()) {
  console.log(touch.actor + ": " + touch.message);
}
console.log("Evolution:", JSON.stringify(relay.evolution()));

try {
  relay.claim(invitation, { actor: "Ada", action: "bless", message: "Again?" });
  throw new Error("Expected the used invitation to be rejected.");
} catch (error) {
  if (error.message !== "invite_invalid_or_already_used") throw error;
  console.log("Original invitation:", error.message);
}
