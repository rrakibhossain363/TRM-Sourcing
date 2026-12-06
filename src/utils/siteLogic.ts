import type { StatItem } from "../data/siteConfig";
import {
  validateAndSanitizeInquiry,
  isSafeExternalUrl,
  type InquiryValidationErrors,
} from "./security.ts";

export interface QuoteFormInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  website?: string;
}

export type QuoteFormErrors = InquiryValidationErrors;

export { isSafeExternalUrl };

/**
 * Only return stats explicitly marked as verified: true
 * so unproven numbers are never displayed on the site.
 */
export function getVerifiedStats(stats: readonly StatItem[]): StatItem[] {
  return stats.filter((item) => item.verified === true);
}

/**
 * Build a clean WhatsApp click-to-chat URL from an international phone number.
 */
export function formatWhatsAppLink(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}

/**
 * Build a tel: href cleanly from a phone string.
 */
export function formatTelLink(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

/**
 * Determine whether a navigation link or its dropdown children match the active pathname.
 */
export function isRouteActive(
  currentPath: string,
  targetPath: string,
  childPaths?: readonly string[]
): boolean {
  if (targetPath === "/") {
    return currentPath === "/";
  }
  if (currentPath === targetPath || currentPath.startsWith(`${targetPath}/`)) {
    return true;
  }
  if (childPaths && childPaths.length > 0) {
    return childPaths.some(
      (child) => currentPath === child || currentPath.startsWith(`${child}/`)
    );
  }
  return false;
}

/**
 * Validate and sanitize quote inquiry fields without silent fallbacks.
 */
export function validateQuoteForm(input: QuoteFormInput): {
  valid: boolean;
  isBot: boolean;
  errors: QuoteFormErrors;
} {
  const result = validateAndSanitizeInquiry(input);
  return {
    valid: result.valid,
    isBot: result.isBot,
    errors: result.errors,
  };
}

/**
 * Resolves a ?category= query parameter against an explicit allowlist,
 * defaulting safely to "all" for unrecognized or empty inputs.
 */
export function resolveAccessoryCategoryParam<T extends string>(
  rawParam: string | null | undefined,
  allowedIds: readonly T[]
): T | "all" {
  if (!rawParam) return "all";
  const normalized = rawParam.trim().toLowerCase();
  const match = allowedIds.find((id) => id === normalized);
  return match ?? "all";
}

/**
 * Filters accessory catalog items by category id.
 */
export function filterAccessoriesByCategory<
  T extends { categoryId: string },
>(items: readonly T[], categoryId: string): T[] {
  if (categoryId === "all") {
    return [...items];
  }
  return items.filter((item) => item.categoryId === categoryId);
}

/**
 * Maps a product catalog category label onto one of the validated QUOTE_CATEGORIES options.
 */
export function mapAccessoryCategoryToQuoteCategory(
  rawCategory: string | null | undefined,
  quoteCategories: readonly string[]
): string {
  const fallback = quoteCategories[0] ?? "Garment Accessories & Trims";
  if (!rawCategory) return fallback;
  const normalized = rawCategory.trim().toLowerCase();
  if (normalized.includes("branding") || normalized.includes("label")) {
    return (
      quoteCategories.find((c) => c === "Woven Labels & Hang Tags") ?? fallback
    );
  }
  if (normalized.includes("hardware") || normalized.includes("closure")) {
    return (
      quoteCategories.find((c) => c === "Buttons, Zippers & Hardware") ??
      fallback
    );
  }
  return fallback;
}

export interface InquiryDispatchInput {
  referenceId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  message: string;
}

/**
 * Builds a pre-filled mailto: link for direct inquiry submission to TRM Sourcing.
 */
export function buildInquiryMailtoUrl(
  recipientEmail: string,
  input: InquiryDispatchInput
): string {
  const subject = `Quote Request (${input.referenceId}): ${input.category}`;
  const body = [
    `Reference ID: ${input.referenceId}`,
    `Name: ${input.name}`,
    `Company / Factory: ${input.company || "Not provided"}`,
    `Business Email: ${input.email}`,
    `Contact / WhatsApp: ${input.phone || "Not provided"}`,
    `Category: ${input.category}`,
    "",
    "Specifications & Quantities:",
    input.message,
  ].join("\n");

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Builds the structured FormSubmit AJAX payload forwarded to trmsourcing@gmail.com.
 */
export function buildFormSubmitPayload(input: InquiryDispatchInput): Record<string, string> {
  return {
    name: input.name,
    company: input.company || "Not provided",
    email: input.email,
    phone: input.phone || "Not provided",
    category: input.category,
    referenceId: input.referenceId,
    message: input.message,
    _subject: `TRM Sourcing Inquiry (${input.referenceId}): ${input.category}`,
    _replyto: input.email,
    _template: "table",
    _captcha: "false",
  };
}
