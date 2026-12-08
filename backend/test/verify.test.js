import { test } from "node:test";
import assert from "node:assert/strict";

// Pure unit test of the identifier normalizer.
// Mirrors the logic in src/routes/verify.js so it can run without a database.

const PC_PATTERN = /^PC-\d{4,}$/i;
const PO_PATTERN = /^PO-\d{4,}$/i;

function normalizeIdentifier(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().replace(/\s+/g, "").toUpperCase();
  if (!trimmed) return null;
  if (PC_PATTERN.test(trimmed)) return { kind: "PC", value: trimmed };
  if (PO_PATTERN.test(trimmed)) return { kind: "PO", value: trimmed };
  return { kind: "INVALID", value: trimmed };
}

test("accepts valid PC formats", () => {
  for (const v of ["PC-100001", "pc-100001", " PC-1000001 ", "PC-1234"]) {
    assert.equal(normalizeIdentifier(v)?.kind, "PC", `failed for ${v}`);
  }
});

test("accepts valid PO formats", () => {
  for (const v of ["PO-10001", "po-10001", " PO-1234 "]) {
    assert.equal(normalizeIdentifier(v)?.kind, "PO", `failed for ${v}`);
  }
});

test("REJECTS NIN (directive 3.1)", () => {
  for (const v of [
    "CM12345678ABCD",
    "CM91041234567AB",
    "cm12345678abcd",
  ]) {
    assert.equal(normalizeIdentifier(v)?.kind, "INVALID", `NIN accepted: ${v}`);
  }
});

test("REJECTS phone numbers (directive 3.1)", () => {
  for (const v of ["+256779100001", "0779110001", "256779100001"]) {
    assert.equal(normalizeIdentifier(v)?.kind, "INVALID", `phone accepted: ${v}`);
  }
});

test("REJECTS email addresses (directive 3.1)", () => {
  for (const v of ["user@example.com", "a@b.co"]) {
    assert.equal(normalizeIdentifier(v)?.kind, "INVALID", `email accepted: ${v}`);
  }
});

test("REJECTS arbitrary strings", () => {
  for (const v of ["", "   ", "hello", "PC-", "PO-", "PC-abc", "XPC-100001"]) {
    const r = normalizeIdentifier(v);
    assert.ok(
      r === null || r.kind === "INVALID",
      `unexpected acceptance: ${JSON.stringify(v)} -> ${JSON.stringify(r)}`
    );
  }
});