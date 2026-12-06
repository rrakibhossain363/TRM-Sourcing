export const QUOTE_CATEGORIES = [
  "Garment Accessories & Trims",
  "Woven Labels & Hang Tags",
  "Buttons, Zippers & Hardware",
  "Apparel Sourcing",
  "Projects & Partnerships",
] as const;

export type QuoteCategory = (typeof QUOTE_CATEGORIES)[number];

export interface SanitizedInquiryPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: QuoteCategory;
  message: string;
  website: string;
}

export interface InquiryValidationErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  category?: string;
  message?: string;
  form?: string;
}

const CONTROL_CHARS_SINGLE_LINE = /[\u0000-\u001F\u007F]/g;
const CONTROL_CHARS_MULTILINE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

const SUSPICIOUS_MARKUP_PATTERN =
  /<\s*\/?\s*(script|iframe|object|embed|svg|style|link|meta|base|form)\b|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|\bon[a-z]+\s*=/i;

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const PHONE_PATTERN = /^[+\d\s().-]{6,30}$/;

/**
 * Strips ASCII control characters and null bytes to prevent header/log injection.
 */
export function stripControlChars(
  value: string,
  preserveNewlines = false
): string {
  return value.replace(
    preserveNewlines ? CONTROL_CHARS_MULTILINE : CONTROL_CHARS_SINGLE_LINE,
    " "
  );
}

/**
 * Safely normalizes untrusted input to a bounded string.
 * Rejects non-string values (blocking object/operator payloads).
 */
export function sanitizeTextInput(
  value: unknown,
  maxLength: number,
  options?: { preserveNewlines?: boolean }
): string {
  if (typeof value !== "string") {
    return "";
  }
  const preserveNewlines = options?.preserveNewlines ?? false;
  const cleaned = stripControlChars(value, preserveNewlines)
    .replace(/\r\n/g, "\n")
    .trim();

  if (!preserveNewlines) {
    return cleaned.replace(/\s+/g, " ").slice(0, maxLength);
  }
  return cleaned.replace(/\n{3,}/g, "\n\n").slice(0, maxLength);
}

/**
 * Checks for active script/HTML injection markers in untrusted text fields.
 */
export function containsSuspiciousMarkup(value: string): boolean {
  return SUSPICIOUS_MARKUP_PATTERN.test(value);
}

/**
 * Validates URLs before rendering in href/src to block javascript:, data:, vbscript:,
 * or protocol-relative open redirects (//evil.com).
 */
export function isSafeExternalUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:" ||
      parsed.protocol === "tel:"
    );
  } catch {
    return false;
  }
}

/**
 * Shared strict validation and sanitization used by both the browser form
 * and the Express /api/inquiries endpoint.
 */
export function validateAndSanitizeInquiry(raw: unknown): {
  valid: boolean;
  isBot: boolean;
  sanitized: SanitizedInquiryPayload;
  errors: InquiryValidationErrors;
} {
  const record =
    raw !== null && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : null;

  const name = sanitizeTextInput(record?.name, 100);
  const company = sanitizeTextInput(record?.company, 120);
  const email = sanitizeTextInput(record?.email, 160).toLowerCase();
  const phone = sanitizeTextInput(record?.phone, 30);
  const rawCategory = sanitizeTextInput(record?.category, 80);
  const message = sanitizeTextInput(record?.message, 2000, {
    preserveNewlines: true,
  });
  const website = sanitizeTextInput(record?.website, 120);

  const categoryMatch = QUOTE_CATEGORIES.find((c) => c === rawCategory);
  const category: QuoteCategory = categoryMatch ?? QUOTE_CATEGORIES[0];

  const isBot = website.length > 0;
  const errors: InquiryValidationErrors = {};

  if (!record) {
    errors.form = "Invalid request format.";
  }

  if (!name || name.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  } else if (containsSuspiciousMarkup(name)) {
    errors.name = "Please enter plain text without HTML or script markup.";
  }

  if (company && containsSuspiciousMarkup(company)) {
    errors.company = "Please enter plain text without HTML or script markup.";
  }

  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid business email address.";
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }

  if (rawCategory && !categoryMatch) {
    errors.category = "Please select a valid sourcing category.";
  }

  if (!message || message.length < 10) {
    errors.message =
      "Please describe your sourcing requirements (at least 10 characters).";
  } else if (containsSuspiciousMarkup(message)) {
    errors.message =
      "Please remove active HTML or script syntax from your message.";
  }

  return {
    valid: !isBot && Object.keys(errors).length === 0,
    isBot,
    sanitized: {
      name,
      company,
      email,
      phone,
      category,
      message,
      website,
    },
    errors,
  };
}
