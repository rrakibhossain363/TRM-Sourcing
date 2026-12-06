import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, MessageCircle, Linkedin } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { formatTelLink, formatWhatsAppLink } from "../utils/siteLogic";
import { BrandLogo } from "./BrandLogo";
import { CrosshairFrame } from "./CrosshairFrame";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-20 md:pb-10 pt-4">
      <CrosshairFrame className="rounded-3xl bg-white shadow-[0_14px_40px_-24px_rgba(20,20,22,0.12)]">
        <div className="px-5 py-8 sm:px-10 sm:py-12">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Overview */}
            <div className="lg:col-span-4 space-y-4">
              <Link
                to="/"
                className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23]"
              >
                <BrandLogo />
              </Link>
              <p className="text-sm font-semibold text-[#C93B14]">
                {siteConfig.tagline}
              </p>
              <p className="text-sm leading-relaxed text-[#5A5A62] max-w-sm">
                {siteConfig.subTagline}. Connecting apparel manufacturers and
                buyers with dependable trims, accessories, and production
                oversight from Dhaka, Bangladesh.
              </p>
              <div className="pt-1">
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-full border border-[#E4E4E0] bg-[#F6F6F4] px-4 py-2 text-xs font-medium text-[#141416] hover:border-[#141416]/35 hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>

            {/* Quick Links + Company Links (2-column compact grid on mobile) */}
            <div className="grid grid-cols-2 gap-6 lg:col-span-4 lg:grid-cols-2">
              <div className="space-y-3">
                <h2 className="font-display text-sm font-bold text-[#141416]">
                  Quick Links
                </h2>
                <ul className="space-y-1 text-sm text-[#5A5A62]">
                  <li>
                    <Link
                      to="/"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/products"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/applications"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Applications
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/sustainability"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Sustainability
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/downloads"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Downloads
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/gallery"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Gallery
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-sm font-bold text-[#141416]">
                  Company
                </h2>
                <ul className="space-y-1 text-sm text-[#5A5A62]">
                  <li>
                    <Link
                      to="/company"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      About TRM Sourcing
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/owner"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Owner Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/projects"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/projects/black-soldier-fly"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Black Soldier Fly
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/projects/trade-goalsbd"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Trade Goals BD
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#C93B14] transition-colors"
                    >
                      Request Quote
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Block */}
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-display text-sm font-bold text-[#141416]">
                Dhaka Office &amp; Direct Contact
              </h2>
              <ul className="space-y-2.5 text-sm text-[#5A5A62]">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="h-4 w-4 text-[#F04E23] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">
                    {siteConfig.contact.address}
                  </span>
                </li>
                <li className="flex items-center gap-2.5 flex-wrap">
                  <Phone
                    className="h-4 w-4 text-[#F04E23] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={formatTelLink(siteConfig.contact.phone1)}
                    className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-[#141416] hover:text-[#C93B14] transition-colors tabular-nums"
                  >
                    {siteConfig.contact.phone1Display}
                  </a>
                  {siteConfig.contact.phone1Whatsapp && (
                    <a
                      href={formatWhatsAppLink(siteConfig.contact.phone1)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] sm:min-h-0 items-center gap-1 rounded-full bg-[#FFF3EE] px-3 py-1 text-xs font-medium text-[#C93B14] hover:bg-[#F04E23] hover:text-white transition-colors"
                    >
                      <MessageCircle className="h-3 w-3" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 text-[#F04E23] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={formatTelLink(siteConfig.contact.phone2)}
                    className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-[#141416] hover:text-[#C93B14] transition-colors tabular-nums"
                  >
                    {siteConfig.contact.phone2Display}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 text-[#F04E23] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-[#141416] hover:text-[#C93B14] transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-col gap-2 border-t border-[#E4E4E0] pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[#5A5A62]">
            <p>
              &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
            </p>
            <p>
              {siteConfig.tagline} · {siteConfig.locationShort}
            </p>
          </div>
        </div>
      </CrosshairFrame>
    </footer>
  );
}
