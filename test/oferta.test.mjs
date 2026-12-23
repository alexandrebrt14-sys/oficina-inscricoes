import test from "node:test";
import assert from "node:assert/strict";
import { prazoPara } from "../config/oferta.mjs";

test("mantém a primeira virada", () => {
  assert.equal(prazoPara(Date.parse("2026-12-12T11:59:59Z")), 7);
  assert.equal(prazoPara(Date.parse("2026-12-12T12:00:00Z")), 14);
});

test("V3 inclui a virada, respeita o fuso e conserva o segundo anterior", () => {
  assert.equal(prazoPara(Date.parse("2026-12-19T08:59:59-03:00")), 14);
  assert.equal(prazoPara(Date.parse("2026-12-19T09:00:00-03:00")), 21);
  assert.equal(prazoPara(Date.parse("2026-12-19T12:00:00Z")), 21);
  assert.equal(prazoPara(Date.parse("2026-12-19T09:01:00-03:00")), 21);
});
