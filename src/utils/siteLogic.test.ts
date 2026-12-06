import test from "node:test";
import assert from "node:assert/strict";
import { siteConfig } from "../data/siteConfig.ts";
import {
  getVerifiedStats,
  formatWhatsAppLink,
  formatTelLink,
  isRouteActive,
  validateQuoteForm,
  isSafeExternalUrl,
} from "./siteLogic.ts";
import {
  sanitizeTextInput,
  containsSuspiciousMarkup,
  validateAndSanitizeInquiry,
} from "./security.ts";

test("getVerifiedStats hides unverified stats by default", () => {
  const seeded = getVerifiedStats(siteConfig.stats);
  assert.equal(seeded.length, 0);
});

test("getVerifiedStats returns only stats with verified: true", () => {
  const mixed = [
    { id: "a", label: "A", value: "10", verified: false },
    { id: "b", label: "B", value: "20", verified: true },
  ];
  const result = getVerifiedStats(mixed);
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "b");
});

test("formatWhatsAppLink strips + and spaces for phone1", () => {
  assert.equal(
    formatWhatsAppLink(siteConfig.contact.phone1),
    "https://wa.me/8801722063010"
  );
  assert.equal(formatTelLink(siteConfig.contact.phone2), "tel:+8801568081814");
});

test("isRouteActive detects root, subpaths, and Company dropdown children", () => {
  assert.equal(isRouteActive("/", "/"), true);
  assert.equal(isRouteActive("/products", "/"), false);
  assert.equal(
    isRouteActive("/owner", "/company", ["/company", "/owner", "/projects"]),
    true
  );
  assert.equal(
    isRouteActive("/projects/black-soldier-fly", "/company", [
      "/company",
      "/owner",
      "/projects",
    ]),
    true
  );
});

test("validateQuoteForm rejects missing required fields and accepts valid input", () => {
  const bad = validateQuoteForm({
    name: "",
    company: "",
    email: "not-an-email",
    phone: "",
    category: "Garment Accessories & Trims",
    message: "Hi",
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.message);

  const good = validateQuoteForm({
    name: "Amina Rahman",
    company: "Dhaka Knit Ltd",
    email: "amina@dhakaknit.example",
    phone: "+8801700000000",
    category: "Garment Accessories & Trims",
    message: "Need woven labels and metal buttons for 20,000 units.",
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test("security helpers block script/HTML payloads, object operator payloads, and unsafe URLs", () => {
  assert.equal(
    containsSuspiciousMarkup('<img src=x onerror=alert(1)>'),
    true
  );
  assert.equal(containsSuspiciousMarkup("<script>alert(1)</script>"), true);
  assert.equal(containsSuspiciousMarkup("Need 5,000 woven labels"), false);

  // Non-string operator payloads collapse safely to empty string
  assert.equal(sanitizeTextInput({ $gt: "" }, 100), "");

  // Rejects XSS & invalid category & detects honeypot bots
  const malicious = validateAndSanitizeInquiry({
    name: "Alice<script>alert(1)</script>",
    email: "alice@example.com\r\nBcc:evil@attacker.com",
    category: "Invalid Category",
    message: "Need trims <iframe src=x></iframe> for shirt order.",
    website: "http://spam-bot.example",
  });
  assert.equal(malicious.valid, false);
  assert.equal(malicious.isBot, true);
  assert.ok(malicious.errors.name);
  assert.ok(malicious.errors.category);
  assert.ok(malicious.errors.message);

  // URL scheme safety
  assert.equal(isSafeExternalUrl("https://wa.me/8801722063010"), true);
  assert.equal(isSafeExternalUrl("mailto:trmsourcing@gmail.com"), true);
  assert.equal(isSafeExternalUrl("tel:+8801722063010"), true);
  assert.equal(isSafeExternalUrl("/products"), true);
  assert.equal(isSafeExternalUrl("javascript:alert(1)"), false);
  assert.equal(isSafeExternalUrl("data:text/html,<script>"), false);
  assert.equal(isSafeExternalUrl("//evil.example/phish"), false);
});
