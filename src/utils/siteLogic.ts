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
