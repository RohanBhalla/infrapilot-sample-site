import { test } from "node:test";
import assert from "node:assert/strict";
import { greeting } from "../src/greeting.js";

const at = (hour) => new Date(2026, 0, 1, hour);

test("morning, afternoon and evening", () => {
  assert.equal(greeting(at(9)), "Good morning!");
  assert.equal(greeting(at(14)), "Good afternoon!");
  assert.equal(greeting(at(20)), "Good evening!");
});
