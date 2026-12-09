import test from "node:test";
import assert from "node:assert/strict";
import { siteConfig } from "../data/siteConfig.ts";
import {
  ACCESSORY_CATEGORIES,
  ACCESSORIES_CATALOG,
} from "../data/accessoriesCatalog.ts";
import {
  getVerifiedStats,
  formatWhatsAppLink,
  formatTelLink,
  isRouteActive,
  validateQuoteForm,
  isSafeExternalUrl,
  resolveAccessoryCategoryParam,
  filterAccessoriesByCategory,
  mapAccessoryCategoryToQuoteCategory,
  buildInquiryMailtoUrl,
  buildFormSubmitPayload,
} from "./siteLogic.ts";
import {
  QUOTE_CATEGORIES,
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

test("whatsappUrl uses wa.me hyperlink without exposing phone fields in siteConfig.contact", () => {
  assert.equal(siteConfig.contact.whatsappUrl, "https://wa.me/8801722063010");
  assert.equal(formatWhatsAppLink("+8801722063010"), "https://wa.me/8801722063010");
  assert.equal(formatTelLink("+8801568081814"), "tel:+8801568081814");
  assert.equal("phone1Display" in siteConfig.contact, false);
  assert.equal("phone2Display" in siteConfig.contact, false);
  assert.equal(siteConfig.contact.address.includes("35/A"), false);
  assert.equal(siteConfig.contact.address.includes("Road-04"), false);
  assert.equal(siteConfig.contact.address.includes("Block-A"), false);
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

test("accessory catalog category resolution and filtering match prototype counts", () => {
  const allowedIds = ACCESSORY_CATEGORIES.map((c) => c.id);

  assert.equal(resolveAccessoryCategoryParam(null, allowedIds), "all");
  assert.equal(
    resolveAccessoryCategoryParam("<script>alert(1)</script>", allowedIds),
    "all"
  );
  assert.equal(
    resolveAccessoryCategoryParam("TRIMS-WEBBING", allowedIds),
    "trims-webbing"
  );

  assert.equal(filterAccessoriesByCategory(ACCESSORIES_CATALOG, "all").length, 16);
  assert.equal(
    filterAccessoriesByCategory(ACCESSORIES_CATALOG, "branding-labeling").length,
    3
  );
  assert.equal(
    filterAccessoriesByCategory(ACCESSORIES_CATALOG, "trims-webbing").length,
    5
  );
  assert.equal(
    filterAccessoriesByCategory(ACCESSORIES_CATALOG, "hardware-closure").length,
    3
  );
  assert.equal(
    filterAccessoriesByCategory(ACCESSORIES_CATALOG, "packaging-tapes").length,
    4
  );
  assert.equal(
    filterAccessoriesByCategory(ACCESSORIES_CATALOG, "fashion-accessories").length,
    1
  );

  assert.equal(
    mapAccessoryCategoryToQuoteCategory("Branding & Labeling", QUOTE_CATEGORIES),
    "Woven Labels & Hang Tags"
  );
  assert.equal(
    mapAccessoryCategoryToQuoteCategory("Hardware & Closure", QUOTE_CATEGORIES),
    "Buttons, Zippers & Hardware"
  );
  assert.equal(
    mapAccessoryCategoryToQuoteCategory("Packaging & Tapes", QUOTE_CATEGORIES),
    "Garment Accessories & Trims"
  );
});

import {
  resolve3DFinishId,
  resolveCameraPresetId,
  mapCategoryTo3DModelKey,
  computeExplodedOffset,
  stepDampedValue,
} from "../three/presets.ts";

test("3D preset resolution, category model mapping, and damping math stay deterministic", () => {
  assert.equal(resolve3DFinishId("gunmetal"), "gunmetal");
  assert.equal(resolve3DFinishId("copper"), "copper");
  assert.equal(resolve3DFinishId("invalid-value"), "brass");

  assert.equal(resolveCameraPresetId("top"), "top");
  assert.equal(resolveCameraPresetId("macro"), "macro");
  assert.equal(resolveCameraPresetId(undefined), "isometric");

  assert.equal(
    mapCategoryTo3DModelKey("hardware-closure"),
    "hardware-closure"
  );
  assert.equal(mapCategoryTo3DModelKey("all"), "showroom-flatlay");
  assert.equal(mapCategoryTo3DModelKey(null), "showroom-flatlay");

  assert.equal(computeExplodedOffset(0.2, 0, 1), 0.2);
  assert.equal(computeExplodedOffset(0.2, 2, 0), 0.2);
  assert.ok(Math.abs(computeExplodedOffset(0.2, 2, 0.5, 0.3) - 0.5) < 1e-6);

  const next = stepDampedValue(0, 1, 8, 0.05);
  assert.ok(next > 0.25 && next < 0.45);
});

test("buildInquiryMailtoUrl and buildFormSubmitPayload include recipient, replyTo, and referenceId", () => {
  const sample = {
    referenceId: "TRM-20261206-ABC123",
    name: "Amina Rahman",
    company: "Dhaka Knit Ltd",
    email: "amina@dhakaknit.example",
    phone: "+8801700000000",
    category: "Garment Accessories & Trims",
    message: "Need 10,000 woven labels and hang tags.",
  };
  const mailto = buildInquiryMailtoUrl(siteConfig.contact.email, sample);
  assert.ok(mailto.startsWith("mailto:trmsourcing@gmail.com?subject="));
  assert.ok(mailto.includes("TRM-20261206-ABC123"));

  const payload = buildFormSubmitPayload(sample);
  assert.equal(payload._replyto, "amina@dhakaknit.example");
  assert.equal(payload.referenceId, "TRM-20261206-ABC123");
  assert.equal(payload._template, "table");
});

import { founderPortfolio } from "../data/founderPortfolio.ts";

test("leadership config uses Founder rather than Proprietor", () => {
  assert.equal(siteConfig.proprietor.role, "Founder");
  assert.equal(JSON.stringify(siteConfig).toLowerCase().includes("proprietor") && siteConfig.proprietor.role.toLowerCase().includes("proprietor"), false);
  assert.equal(
    siteConfig.companyStoryHighlights.some((item) => /proprietor/i.test(item.title + item.summary)),
    false
  );
  assert.equal(
    siteConfig.clientGuarantees.some((item) => /proprietor/i.test(item.title + item.description)),
    false
  );
  assert.equal(/proprietor/i.test(siteConfig.seo["/owner"].description), false);
});

test("founderPortfolio stays consistent with CV details, privacy rules, and curated photos", () => {
  assert.equal("cvPdfUrl" in founderPortfolio, false);
  assert.equal("cvFileName" in founderPortfolio, false);
  assert.equal("personalEmail" in founderPortfolio, false);
  assert.equal("references" in founderPortfolio.toolsAndCerts, false);
  assert.equal(founderPortfolio.offerings.length, 3);
  assert.equal(founderPortfolio.featuredWork.length, 3);
  assert.equal(founderPortfolio.photoStoryGallery.length, 14);
  const weddingPhoto = founderPortfolio.photoStoryGallery.find(
    (p) => p.image === "/assets/aistudio/IMG-20260525-WA0004_4333e2d0.jpg"
  );
  assert.equal(weddingPhoto?.category, "Family & Celebrations");
  assert.match(weddingPhoto?.title ?? "", /Family Wedding Program/i);
  const fianceLaughing = founderPortfolio.photoStoryGallery.find(
    (p) => p.image === "/assets/aistudio/IMG_20260227_052620_191_081dac3a.webp"
  );
  assert.equal(fianceLaughing?.category, "Family & Celebrations");
  assert.match(fianceLaughing?.caption ?? "", /fiancée/i);
  const serialized = JSON.stringify(founderPortfolio);
  assert.equal(/proprietor/i.test(serialized), false);
  assert.equal(/\+880\d{7,}/.test(serialized), false);
  assert.equal(/\bC?GPA\b/i.test(serialized), false);
  assert.equal(serialized.includes("rrakibhossain363@gmail.com"), false);
  assert.equal(serialized.includes("CV_Rakib_Hossain"), false);
});

