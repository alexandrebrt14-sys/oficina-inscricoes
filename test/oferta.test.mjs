import test from "node:test";
import assert from "node:assert/strict";
import { prazoPara } from "../config/oferta.mjs";

test("mantém a primeira virada", () => {
  assert.equal(prazoPara(Date.parse("2026-12-12T11:59:59Z")), 7);
  assert.equal(prazoPara(Date.parse("2026-12-12T12:00:00Z")), 14);
});
