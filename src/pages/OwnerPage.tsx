import { Link } from "react-router-dom";
import { Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { formatTelLink, formatWhatsAppLink } from "../utils/siteLogic";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function OwnerPage() {
  return (
    <>
      <SeoHead path="/owner" />
      <PageHero
        kicker="Leadership"
        titlePrefix={siteConfig.proprietor.name}
        titleAccent={`— ${siteConfig.proprietor.role}`}
        description="Leading TRM Sourcing in Dhaka, Bangladesh with direct oversight across client inquiries, vendor coordination, and quality follow-up."
        breadcrumbLabel="Owner Profile"
        actions={
          <Button asChild variant="accent" size="lg">
            <a
              href={siteConfig.proprietor.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>Connect on LinkedIn</span>
            </a>
          </Button>
        }
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-display text-2xl font-extrabold text-[#141416]">
                  Direct Contact &amp; Office Details
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#5A5A62]">
                  {siteConfig.proprietor.name} serves as{" "}
                  {siteConfig.proprietor.role} of {siteConfig.companyName},
                  working directly with garment manufacturers and international
                  buyers to coordinate trims, accessories, and apparel sourcing
                  from Dhaka.
                </p>

                <ul className="space-y-3 text-sm text-[#141416]">
                  <li className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 text-[#F04E23]"
                      aria-hidden="true"
                    />
                    <a
                      href={formatTelLink(siteConfig.contact.phone1)}
                      className="font-medium hover:text-[#C93B14] tabular-nums"
                    >
                      {siteConfig.contact.phone1Display}
                    </a>
                    <a
                      href={formatWhatsAppLink(siteConfig.contact.phone1)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#FFF3EE] px-2.5 py-0.5 text-xs font-medium text-[#C93B14] hover:bg-[#F04E23] hover:text-white transition-colors"
                    >
                      <MessageCircle className="h-3 w-3" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 text-[#F04E23]"
                      aria-hidden="true"
                    />
                    <a
                      href={formatTelLink(siteConfig.contact.phone2)}
                      className="font-medium hover:text-[#C93B14] tabular-nums"
                    >
                      {siteConfig.contact.phone2Display}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail
                      className="h-4 w-4 text-[#F04E23]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium hover:text-[#C93B14]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="h-4 w-4 text-[#F04E23] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-[#5A5A62]">
                      {siteConfig.contact.address}
                    </span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Button asChild variant="default">
                    <Link to="/contact">Send an Inquiry</Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <Card className="p-6 sm:p-8 bg-[#F8F8F6] border-[#E4E4E0] space-y-5">
                  <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-6 border border-[#E4E4E0] text-center">
                    <img
                      src={siteConfig.logoImage}
                      alt={`${siteConfig.companyName} logo`}
                      referrerPolicy="no-referrer"
                      className="h-20 w-auto object-contain brightness-[1.12] contrast-[1.25] mix-blend-multiply"
                    />
                    <p className="mt-3 font-display text-lg font-extrabold text-[#141416]">
                      {siteConfig.proprietor.name}
                    </p>
                    <p className="text-sm font-medium text-[#C93B14]">
                      {siteConfig.proprietor.role} · {siteConfig.companyName}
                    </p>
                    <p className="mt-1 text-xs text-[#5A5A62]">
                      {siteConfig.tagline}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Button asChild variant="accent" size="default">
                      <a
                        href={formatWhatsAppLink(siteConfig.contact.phone1)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp Direct</span>
                      </a>
                    </Button>
                    <Button asChild variant="glass" size="default">
                      <a href={`mailto:${siteConfig.contact.email}`}>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Email Direct</span>
                      </a>
                    </Button>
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
