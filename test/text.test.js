import test from "node:test";
import assert from "node:assert/strict";

import { normalizeText, validateAction } from "../src/text.js";

test("text is normalized", () => {
  assert.equal(normalizeText("  hello    panda ", 80), "hello panda");
});

test("blank text is rejected", () => {
  assert.throws(() => normalizeText("   ", 80), /invalid_text_length/);
});

test("text must be a primitive string rather than an implicitly converted value", () => {
  for (const value of [null, undefined, 42, true, new String("panda"), ["panda"], {}]) {
    assert.throws(() => normalizeText(value, 80), /text_must_be_string/);
  }
});

test("only bless and corrupt exist", () => {
  assert.equal(validateAction("bless"), "bless");
  assert.equal(validateAction("corrupt"), "corrupt");
  assert.throws(() => validateAction("neutral"), /invalid_action/);
});
