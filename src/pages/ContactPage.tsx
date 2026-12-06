import { useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import {
  CheckCircle2,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import {
  formatTelLink,
  formatWhatsAppLink,
  mapAccessoryCategoryToQuoteCategory,
  validateQuoteForm,
  type QuoteFormErrors,
} from "../utils/siteLogic";
import { QUOTE_CATEGORIES } from "../utils/security";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function ContactPage() {
  const location = useLocation();
  const state = location.state as {
    requestedDocument?: string;
    requestedItem?: string;
    requestedCategory?: string;
  } | null;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<string>(() =>
    mapAccessoryCategoryToQuoteCategory(
      state?.requestedCategory,
      QUOTE_CATEGORIES
    )
  );
  const [message, setMessage] = useState(() => {
    if (state?.requestedItem) {
      return `Requesting quote and sampling details for: ${state.requestedItem}${
        state.requestedCategory ? ` (${state.requestedCategory})` : ""
      }.`;
    }
    if (state?.requestedDocument) {
      return `Please share ${state.requestedDocument} with our team.`;
    }
    return "";
  });
  // Anti-bot honeypot field (kept visually hidden and empty for real users)
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateQuoteForm({
      name,
      company,
      email,
      phone,
      category,
      message,
      website,
    });

    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedRefId(null);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          category,
          message,
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        errors?: QuoteFormErrors;
      } | null;

      if (!response.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        } else {
          setErrors({
            form:
              data?.error ||
              "Unable to submit inquiry right now. Please try WhatsApp or email.",
          });
        }
        return;
      }

      setSubmittedRefId(data?.referenceId || "TRM-INQUIRY");
    } catch {
      setErrors({
        form: "Network error while sending inquiry. Please verify your connection or message us on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SeoHead path="/contact" />
      <PageHero
        kicker="Contact & Inquiries"
        titlePrefix="Request a"
        titleAccent="Sourcing Quote"
        description="Reach our Dhaka office directly by WhatsApp, phone, or email, or submit your sourcing specifications below."
        breadcrumbLabel="Contact"
      />

      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-4 sm:p-10 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
              {/* Contact Information */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="p-5 sm:p-6 bg-[#141416] text-white border-white/10">
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#FF7A55]">
                    {siteConfig.wordmark}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                    Direct Dhaka Office
                  </h2>
                  <p className="mt-2 text-sm text-[#C4C4CC]">
                    {siteConfig.proprietor.name} · {siteConfig.proprietor.role}
                  </p>

                  <ul className="mt-6 space-y-3.5 text-sm">
                    <li className="flex items-start gap-3">
                      <MapPin
                        className="h-4 w-4 text-[#FF7A55] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[#E2E2E8] leading-relaxed">
                        {siteConfig.contact.address}
                      </span>
                    </li>
                    <li className="flex items-center gap-3 flex-wrap">
                      <Phone
                        className="h-4 w-4 text-[#FF7A55] shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={formatTelLink(siteConfig.contact.phone1)}
                        className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-white hover:text-[#FF7A55] tabular-nums"
                      >
                        {siteConfig.contact.phone1Display}
                      </a>
                      {siteConfig.contact.phone1Whatsapp && (
                        <a
                          href={formatWhatsAppLink(siteConfig.contact.phone1)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] sm:min-h-0 items-center gap-1 rounded-full bg-[#F04E23] px-3 py-1 text-xs font-medium text-white hover:bg-[#D93E14] transition-colors"
                        >
                          <MessageCircle
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone
                        className="h-4 w-4 text-[#FF7A55] shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={formatTelLink(siteConfig.contact.phone2)}
                        className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-white hover:text-[#FF7A55] tabular-nums"
                      >
                        {siteConfig.contact.phone2Display}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Mail
                        className="h-4 w-4 text-[#FF7A55] shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-white hover:text-[#FF7A55]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Linkedin
                        className="h-4 w-4 text-[#FF7A55] shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={siteConfig.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-white hover:text-[#FF7A55]"
                      >
                        LinkedIn · Rakib Hossain
                      </a>
                    </li>
                  </ul>
                </Card>
              </div>

              {/* Quote Inquiry Form */}
              <div className="lg:col-span-7">
                <Card className="p-5 sm:p-8 bg-[#F8F8F6]/65 border-[#E4E4E0]">
                  {submittedRefId ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="py-8 text-center space-y-4"
                    >
                      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF3EE] text-[#C93B14]">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h2 className="font-display text-2xl font-bold text-[#141416]">
                        Inquiry Prepared
                      </h2>
                      <p className="text-xs font-semibold text-[#C93B14] tabular-nums">
                        Reference: {submittedRefId}
                      </p>
                      <p className="mx-auto max-w-md text-sm leading-relaxed text-[#5A5A62]">
                        Thank you, {name}. Your sourcing inquiry for{" "}
                        <span className="font-semibold text-[#141416]">
                          {category}
                        </span>{" "}
                        has been verified and recorded. For immediate follow-up,
                        you can also email{" "}
                        <a
                          href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                            `Quote Request (${submittedRefId}): ${category}`
                          )}&body=${encodeURIComponent(
                            `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\n\n${message}`
                          )}`}
                          className="text-[#C93B14] font-semibold underline"
                        >
                          {siteConfig.contact.email}
                        </a>{" "}
                        or message us on WhatsApp.
                      </p>
                      <div className="pt-2 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
                        <Button
                          type="button"
                          variant="glass"
                          onClick={() => {
                            setSubmittedRefId(null);
                            setName("");
                            setCompany("");
                            setEmail("");
                            setPhone("");
                            setMessage("");
                            setWebsite("");
                          }}
                        >
                          Send Another Inquiry
                        </Button>
                        <Button asChild variant="accent">
                          <a
                            href={formatWhatsAppLink(siteConfig.contact.phone1)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            <span>Chat on WhatsApp</span>
                          </a>
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div>
                        <h2 className="font-display text-xl font-bold text-[#141416]">
                          Project &amp; Quote Inquiry
                        </h2>
                        <p className="mt-1 text-sm text-[#5A5A62]">
                          Share item details, target quantities, and delivery
                          timeline.
                        </p>
                      </div>

                      {errors.form && (
                        <div
                          role="alert"
                          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                        >
                          {errors.form}
                        </div>
                      )}

                      {/* Visually hidden anti-bot honeypot field */}
                      <div
                        aria-hidden="true"
                        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                      >
                        <label htmlFor="quote-website">Website</label>
                        <input
                          id="quote-website"
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="quote-name"
                            className="block text-xs font-semibold text-[#141416] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="quote-name"
                            type="text"
                            maxLength={100}
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            aria-invalid={Boolean(errors.name)}
                            className="w-full min-h-[44px] rounded-xl border border-[#E4E4E0] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#141416] placeholder:text-[#5A5A62]/60 focus:border-[#F04E23] focus:outline-none focus:ring-2 focus:ring-[#F04E23]/20"
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-red-600">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="quote-company"
                            className="block text-xs font-semibold text-[#141416] mb-1.5"
                          >
                            Company / Factory
                          </label>
                          <input
                            id="quote-company"
                            type="text"
                            maxLength={120}
                            autoComplete="organization"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Company name"
                            aria-invalid={Boolean(errors.company)}
                            className="w-full min-h-[44px] rounded-xl border border-[#E4E4E0] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#141416] placeholder:text-[#5A5A62]/60 focus:border-[#F04E23] focus:outline-none focus:ring-2 focus:ring-[#F04E23]/20"
                          />
                          {errors.company && (
                            <p className="mt-1 text-xs text-red-600">
                              {errors.company}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="quote-email"
                            className="block text-xs font-semibold text-[#141416] mb-1.5"
                          >
                            Business Email *
                          </label>
                          <input
                            id="quote-email"
                            type="email"
                            inputMode="email"
                            maxLength={160}
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.com"
                            aria-invalid={Boolean(errors.email)}
                            className="w-full min-h-[44px] rounded-xl border border-[#E4E4E0] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#141416] placeholder:text-[#5A5A62]/60 focus:border-[#F04E23] focus:outline-none focus:ring-2 focus:ring-[#F04E23]/20"
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="quote-phone"
                            className="block text-xs font-semibold text-[#141416] mb-1.5"
                          >
                            Phone / WhatsApp
                          </label>
                          <input
                            id="quote-phone"
                            type="tel"
                            inputMode="tel"
                            maxLength={30}
                            autoComplete="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+880..."
                            aria-invalid={Boolean(errors.phone)}
                            className="w-full min-h-[44px] rounded-xl border border-[#E4E4E0] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#141416] placeholder:text-[#5A5A62]/60 focus:border-[#F04E23] focus:outline-none focus:ring-2 focus:ring-[#F04E23]/20"
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs text-red-600">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-category"
                          className="block text-xs font-semibold text-[#141416] mb-1.5"
                        >
                          Sourcing Category
                        </label>
                        <select
                          id="quote-category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full min-h-[44px] rounded-xl border border-[#E4E4E0] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#141416] focus:border-[#F04E23] focus:outline-none focus:ring-2 focus:ring-[#F04E23]/20"
                        >
                          {QUOTE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                        {errors.category && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.category}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-message"
                          className="block text-xs font-semibold text-[#141416] mb-1.5"
                        >
                          Specifications &amp; Quantities *
                        </label>
                        <textarea
                          id="quote-message"
                          rows={4}
                          maxLength={2000}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Describe your item specifications, target quantities, and required delivery date..."
                          aria-invalid={Boolean(errors.message)}
                          className="w-full rounded-xl border border-[#E4E4E0] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#141416] placeholder:text-[#5A5A62]/60 focus:border-[#F04E23] focus:outline-none focus:ring-2 focus:ring-[#F04E23]/20"
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        variant="accent"
                        size="lg"
                        disabled={submitting}
                        className="w-full sm:w-auto"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {submitting
                            ? "Verifying & Submitting..."
                            : "Submit Quote Inquiry"}
                        </span>
                      </Button>
                    </form>
                  )}
                </Card>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
