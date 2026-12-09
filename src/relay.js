import { deriveEvolution } from "./evolution.js";
import { normalizeText, validateAction } from "./text.js";
import { nextToken, sha256 } from "./tokens.js";

export class Relay {
  #secret;
  #activeInviteHash = null;
  #touches = [];

  constructor({ secret }) {
    if (!secret || secret.length < 8) throw new Error("secret_too_short");
    this.#secret = secret;
  }

  seed() {
    if (this.#activeInviteHash !== null || this.#touches.length !== 0) {
      throw new Error("relay_already_seeded");
    }

    const token = nextToken(this.#secret, 0, "genesis");
    this.#activeInviteHash = sha256(token);
    return token;
  }

  claim(invite, { actor, action, message }) {
    if (typeof invite !== "string") throw new Error("invite_must_be_string");
    validateAction(action);

    // Read and normalize caller inputs before checking the current invite.
    // Argument getters may already have made a nested claim.
    const publicActor = normalizeText(actor, 24);
    const publicMessage = normalizeText(message, 80);
    const suppliedHash = sha256(invite);
    if (this.#activeInviteHash === null || suppliedHash !== this.#activeInviteHash) {
      throw new Error("invite_invalid_or_already_used");
    }

    const touch = Object.freeze({
      sequence: this.#touches.length + 1,
      actor: publicActor,
      action,
      message: publicMessage,
    });

    // Consume first: the same capability should never win twice.
    this.#activeInviteHash = null;
    this.#touches.push(touch);

    const token = nextToken(this.#secret, touch.sequence, suppliedHash);
    this.#activeInviteHash = sha256(token);

    return {
      publicTouch: { ...touch },
      nextInvite: token,
    };
  }

  publicHistory() {
    return this.#touches.map((touch) => ({ ...touch }));
  }

  evolution() {
    return deriveEvolution(this.#touches);
  }
}
