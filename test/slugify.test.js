import test from "node:test";
import assert from "node:assert/strict";

import { slugify } from "../src/slugify.js";

test("slugify converts mixed case words to a simple slug", () => {
  assert.equal(slugify("Hello World!"), "hello-world");
});

test("slugify trims leading and trailing whitespace before building the slug", () => {
  assert.equal(slugify("  Hello World  "), "hello-world");
});
