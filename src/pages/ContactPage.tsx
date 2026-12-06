import { useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const inquiryChecklist = [
  "Product or trim category (labels, tags, buttons, zippers, elastics, packaging)",
  "Dimensions, material preference, finish, and Pantone color codes",
  "Estimated order quantity and target sampling / delivery timeline",
];

export function ContactPage() {
  const location = useLocation();
  const state = location.state as {
    requestedDocument?: string;
    requestedItem?: string;
    requestedCategory?: string;
  } | null;

  const subjectText = state?.requestedItem
    ? `Quote Inquiry: ${state.requestedItem}${
        state.requestedCategory ? ` (${state.requestedCategory})` : ""
      }`
    : state?.requestedDocument
    ? `Document Request: ${state.requestedDocument}`
    : "Sourcing & Quote Inquiry — TRM Sourcing";

  const bodyText = state?.requestedItem
    ? `Hello TRM Sourcing,\n\nI would like to request pricing and sampling details for: ${state.requestedItem}${
        state.requestedCategory ? ` (${state.requestedCategory})` : ""
      }.\n\nQuantity:\nTarget Delivery:\nSpecifications:\n`
    : state?.requestedDocument
    ? `Hello TRM Sourcing,\n\nPlease share ${state.requestedDocument} with our team.\n\nCompany:\n`
    : `Hello TRM Sourcing,\n\nI would like to inquire about garment accessories / apparel sourcing.\n\nCompany:\nItem / Category:\nEstimated Quantity:\nSpecifications:\n`;

  const inquiryMailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;

  return (
    <>
      <SeoHead path="/contact" />
      <PageHero
        kicker="Contact & Inquiries"
        titlePrefix="Request a"
        titleAccent="Sourcing Quote"
        description="Reach our Dhaka office directly by email or WhatsApp to discuss specifications, sampling, and pricing."
        breadcrumbLabel="Contact"
      />

      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-4 sm:p-10 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-stretch">
              {/* Contact Information */}
              <div className="lg:col-span-5">
                <Card className="h-full p-5 sm:p-7 trm-3d-dark-panel text-white">
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#60A5FA]">
                    {siteConfig.wordmark}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                    Direct Dhaka Office
                  </h2>
                  <p className="mt-2 text-sm text-[#C7D3E3]">
                    {siteConfig.proprietor.name} · {siteConfig.proprietor.role}
                  </p>

                  <ul className="mt-6 space-y-4 text-sm">
                    <li className="flex items-start gap-3">
                      <MapPin
                        className="h-4 w-4 text-[#60A5FA] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[#E2EAF4] leading-relaxed">
                        {siteConfig.contact.address}
                      </span>
                    </li>
                    {siteConfig.contact.whatsappEnabled && (
                      <li className="flex items-center gap-3">
                        <MessageCircle
                          className="h-4 w-4 text-[#60A5FA] shrink-0"
                          aria-hidden="true"
                        />
                        <a
                          href={siteConfig.contact.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-white hover:text-[#60A5FA] underline underline-offset-4 decoration-[#60A5FA]/50 transition-colors"
                        >
                          Chat on WhatsApp
                        </a>
                      </li>
                    )}
                    <li className="flex items-center gap-3">
                      <Mail
                        className="h-4 w-4 text-[#60A5FA] shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={inquiryMailtoHref}
                        className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-white hover:text-[#60A5FA] underline underline-offset-4 decoration-[#60A5FA]/50 transition-colors"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Linkedin
                        className="h-4 w-4 text-[#60A5FA] shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={siteConfig.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-white hover:text-[#60A5FA]"
                      >
                        LinkedIn · Rakib Hossain
                      </a>
                    </li>
                  </ul>
                </Card>
              </div>

              {/* Email Hyperlink Inquiry Card */}
              <div className="lg:col-span-7">
                <Card className="h-full p-5 sm:p-8 bg-[#F4F7FA]/75 border-[#DCE4EE] flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#005CB9]">
                      Direct Email Inquiry
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                      Send Your Sourcing Inquiry by Email
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#526277]">
                      Email your tech pack, bill of materials, or accessory
                      requirements directly to our Dhaka desk at{" "}
                      <a
                        href={inquiryMailtoHref}
                        className="font-semibold text-[#005CB9] underline underline-offset-4 hover:text-[#081B33] transition-colors"
                      >
                        {siteConfig.contact.email}
                      </a>
                      .
                    </p>

                    {(state?.requestedItem || state?.requestedDocument) && (
                      <div className="rounded-2xl border border-[#005CB9]/25 bg-[#EDF4FC] px-4 py-3 text-xs sm:text-sm text-[#081B33]">
                        Selected topic:{" "}
                        <span className="font-semibold">
                          {state.requestedItem ?? state.requestedDocument}
                        </span>{" "}
                        (pre-filled when you click the email link below).
                      </div>
                    )}

                    <div className="rounded-2xl border border-[#DCE4EE] bg-white p-4 sm:p-5 space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#081B33]">
                        Helpful Details to Include
                      </p>
                      <ul className="space-y-2 text-sm text-[#526277]">
                        {inquiryChecklist.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check
                              className="h-4 w-4 text-[#005CB9] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                    <Button asChild variant="accent" size="lg">
                      <a href={inquiryMailtoHref}>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Email {siteConfig.contact.email}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                    {siteConfig.contact.whatsappEnabled && (
                      <Button asChild variant="glass" size="lg">
                        <a
                          href={siteConfig.contact.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle
                            className="h-4 w-4 text-[#005CB9]"
                            aria-hidden="true"
                          />
                          <span>Chat on WhatsApp</span>
                        </a>
                      </Button>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
