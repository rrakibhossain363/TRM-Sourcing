import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Linkedin } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { BrandLogo } from "./BrandLogo";
import { CrosshairFrame } from "./CrosshairFrame";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-20 md:pb-10 pt-4">
      <CrosshairFrame className="rounded-3xl trm-editorial-card">
        <div className="px-5 py-8 sm:px-10 sm:py-12">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Overview */}
            <div className="lg:col-span-4 space-y-4">
              <Link
                to="/"
                className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9]"
              >
                <BrandLogo />
              </Link>
              <p className="text-sm font-semibold text-[#005CB9]">
                {siteConfig.tagline}
              </p>
              <p className="text-sm leading-relaxed text-[#526277] max-w-sm">
                {siteConfig.subTagline}. Connecting apparel manufacturers and
                buyers with dependable trims, accessories, and production
                oversight from Dhaka, Bangladesh.
              </p>
              <div className="pt-1">
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-full border border-[#DCE4EE] bg-[#F4F7FA] px-4 py-2 text-xs font-medium text-[#081B33] hover:border-[#005CB9]/40 hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#005CB9]" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>

            {/* Quick Links + Company Links (2-column compact grid on mobile) */}
            <div className="grid grid-cols-2 gap-6 lg:col-span-4 lg:grid-cols-2">
              <div className="space-y-3">
                <h2 className="font-display text-sm font-bold text-[#081B33]">
                  Quick Links
                </h2>
                <ul className="space-y-1 text-sm text-[#526277]">
                  <li>
                    <Link
                      to="/"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/products"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/applications"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Applications
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/sustainability"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Sustainability
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/downloads"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Downloads
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/gallery"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Gallery
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-sm font-bold text-[#081B33]">
                  Company
                </h2>
                <ul className="space-y-1 text-sm text-[#526277]">
                  <li>
                    <Link
                      to="/company"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      About TRM Sourcing
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/owner"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Owner Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/projects"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/projects/black-soldier-fly"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Black Soldier Fly
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/projects/trade-goalsbd"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Trade GoalsBD
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[40px] sm:min-h-0 sm:py-1 items-center hover:text-[#005CB9] transition-colors"
                    >
                      Request Quote
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Block */}
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-display text-sm font-bold text-[#081B33]">
                Dhaka Office &amp; Direct Contact
              </h2>
              <ul className="space-y-2.5 text-sm text-[#526277]">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="h-4 w-4 text-[#005CB9] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">
                    {siteConfig.contact.address}
                  </span>
                </li>
                {siteConfig.contact.whatsappEnabled && (
                  <li className="flex items-center gap-2.5">
                    <MessageCircle
                      className="h-4 w-4 text-[#005CB9] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-[#081B33] hover:text-[#005CB9] transition-colors underline underline-offset-4 decoration-[#005CB9]/40"
                    >
                      Chat on WhatsApp
                    </a>
                  </li>
                )}
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 text-[#005CB9] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex min-h-[40px] sm:min-h-0 items-center font-medium text-[#081B33] hover:text-[#005CB9] transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-col gap-2 border-t border-[#DCE4EE] pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[#526277]">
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
