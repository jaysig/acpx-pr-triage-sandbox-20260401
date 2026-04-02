import test from "node:test";
import assert from "node:assert/strict";

import { slugify } from "../src/slugify.js";

test("slugify converts mixed case words to a simple slug", () => {
  assert.equal(slugify("Hello World!"), "hello-world");
});
