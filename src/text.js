export function normalizeText(value, max) {
  if (typeof value !== "string") throw new Error("text_must_be_string");
  const text = value.normalize("NFKC").trim().replace(/\s+/g, " ");
  if (text.length < 1 || text.length > max) {
    throw new Error("invalid_text_length");
  }
  return text;
}

export function validateAction(action) {
  if (action !== "bless" && action !== "corrupt") {
    throw new Error("invalid_action");
  }
  return action;
}
