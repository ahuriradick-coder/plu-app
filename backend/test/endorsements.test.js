import { test } from "node:test";
import assert from "node:assert/strict";

// Unit tests for the validation logic in the endorsement handler.
// These mirror the handler's rules so they can run without a DB.

const AGE_GROUPS = ["18-25","26-35","36-45","46-55","56-65","66-plus"];
const GENDERS = ["female","male"];
const NIN_REGEX = /^[A-Z][MF][A-Z0-9]{12}$/;
const MESSAGE_MAX_LENGTH = 500;
const NAME_MAX_LENGTH = 80;

function validate(body) {
  const errors = [];
  const b = body || {};
  if (!b.firstName || typeof b.firstName !== "string" || b.firstName.trim().length < 2) errors.push("firstName");
  else if (b.firstName.trim().length > NAME_MAX_LENGTH) errors.push("firstName");
  if (!b.lastName || typeof b.lastName !== "string" || b.lastName.trim().length < 2) errors.push("lastName");
  else if (b.lastName.trim().length > NAME_MAX_LENGTH) errors.push("lastName");
  if (b.gender !== undefined && b.gender !== null && b.gender !== "" && !GENDERS.includes(b.gender)) errors.push("gender");
  if (!b.nin || typeof b.nin !== "string") errors.push("nin");
  else if (!NIN_REGEX.test(b.nin.trim().toUpperCase())) errors.push("nin");
  if (!b.ageGroup || !AGE_GROUPS.includes(b.ageGroup)) errors.push("ageGroup");
  if (!b.district || typeof b.district !== "string") errors.push("district");
  if (b.message && b.message.length > MESSAGE_MAX_LENGTH) errors.push("message");
  if (b.consentGiven !== true) errors.push("consentGiven");
  if (!b.source || !["WEB","MOBILE"].includes(b.source)) errors.push("source");
  return errors;
}

const valid = {
  firstName: "Amina", lastName: "Nakato", gender: "female",
  nin: "CM12345678ABCD", ageGroup: "18-25",
  district: "Mbale", message: "I support this.",
  consentGiven: true, consentPublish: false, source: "WEB",
};

test("valid submission passes", () => assert.deepEqual(validate(valid), []));

test("NIN regex: accepts CM12345678ABCD", () => assert.deepEqual(validate({...valid, nin: "CM12345678ABCD"}), []));
test("NIN regex: accepts lowercase after uppercase normalization", () => assert.deepEqual(validate({...valid, nin: "cm12345678abcd"}), []));
test("NIN regex: rejects 15 chars", () => assert.ok(validate({...valid, nin: "CM12345678ABCDE"}).includes("nin")));
test("NIN regex: rejects 13 chars", () => assert.ok(validate({...valid, nin: "CM12345678ABC"}).includes("nin")));
test("NIN regex: rejects second char not M/F", () => assert.ok(validate({...valid, nin: "CX12345678ABCD"}).includes("nin")));
test("NIN regex: rejects first char lowercase (needs uppercasing)", () => assert.ok(validate({...valid, nin: "1M12345678ABCD"}).includes("nin")));

test("gender optional: omitted passes", () => {
  const { gender, ...rest } = valid;
  assert.deepEqual(validate(rest), []);
});
test("gender: 'male' passes", () => assert.deepEqual(validate({...valid, gender: "male"}), []));
test("gender: 'MALE' fails (case-sensitive)", () => assert.ok(validate({...valid, gender: "MALE"}).includes("gender")));
test("gender: 'other' fails", () => assert.ok(validate({...valid, gender: "other"}).includes("gender")));

test("age group: each valid value passes", () => {
  for (const ag of AGE_GROUPS) assert.deepEqual(validate({...valid, ageGroup: ag}), []);
});
test("age group: empty fails", () => assert.ok(validate({...valid, ageGroup: ""}).includes("ageGroup")));
test("age group: 'under-18' fails", () => assert.ok(validate({...valid, ageGroup: "under-18"}).includes("ageGroup")));

test("consent: false fails", () => assert.ok(validate({...valid, consentGiven: false}).includes("consentGiven")));
test("consent: missing fails", () => {
  const { consentGiven, ...rest } = valid;
  assert.ok(validate(rest).includes("consentGiven"));
});

test("source: WEB passes", () => assert.deepEqual(validate({...valid, source: "WEB"}), []));
test("source: MOBILE passes", () => assert.deepEqual(validate({...valid, source: "MOBILE"}), []));
test("source: missing fails", () => {
  const { source, ...rest } = valid;
  assert.ok(validate(rest).includes("source"));
});

test("message optional: omitted passes", () => {
  const { message, ...rest } = valid;
  assert.deepEqual(validate(rest), []);
});
test("message: over 500 chars fails", () => assert.ok(validate({...valid, message: "x".repeat(501)}).includes("message")));

test("firstName: under 2 chars fails", () => assert.ok(validate({...valid, firstName: "A"}).includes("firstName")));
test("lastName: over 80 chars fails", () => assert.ok(validate({...valid, lastName: "x".repeat(81)}).includes("lastName")));
