import { Link } from "react-router-dom";
import { Linkedin, Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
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
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-display text-2xl font-extrabold text-[#081B33]">
                  Direct Contact &amp; Office Details
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#526277]">
                  {siteConfig.proprietor.name} serves as{" "}
                  {siteConfig.proprietor.role} of {siteConfig.companyName},
                  working directly with garment manufacturers and international
                  buyers to coordinate trims, accessories, and apparel sourcing
                  from Dhaka.
                </p>

                <div className="rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] p-4 flex items-start gap-3">
                  <ShieldCheck
                    className="h-5 w-5 text-[#005CB9] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm text-[#526277] leading-relaxed">
                    <span className="block font-semibold text-[#081B33]">
                      Client Satisfaction Commitment
                    </span>
                    Direct communication ensures every sample strike-off, unit
                    price quote, and shipment update stays clear and
                    accountable.
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-[#081B33]">
                  {siteConfig.contact.whatsappEnabled && (
                    <li className="flex items-center gap-3">
                      <MessageCircle
                        className="h-4 w-4 text-[#005CB9]"
                        aria-hidden="true"
                      />
                      <a
                        href={siteConfig.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#081B33] hover:text-[#005CB9] transition-colors underline underline-offset-4 decoration-[#005CB9]/40"
                      >
                        Chat on WhatsApp
                      </a>
                    </li>
                  )}
                  <li className="flex items-center gap-3">
                    <Mail
                      className="h-4 w-4 text-[#005CB9]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium hover:text-[#005CB9] transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="h-4 w-4 text-[#005CB9] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-[#526277]">
                      {siteConfig.contact.address}
                    </span>
                  </li>
                </ul>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Button asChild variant="default">
                    <Link to="/contact">Send an Inquiry</Link>
                  </Button>
                  <Button asChild variant="glass">
                    <Link to="/company">About TRM Sourcing</Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <Spatial3DCard depth="medium">
                  <Card className="p-4 sm:p-6 bg-[#F4F7FA] space-y-4">
                    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white aspect-[3/4]">
                      <img
                        src={siteConfig.proprietor.photo}
                        alt={`${siteConfig.proprietor.name} — ${siteConfig.proprietor.role}, ${siteConfig.companyName}`}
                        className="h-full w-full object-cover object-[50%_22%]"
                      />
                    </div>

                    <div className="rounded-2xl bg-white p-5 border border-[#DCE4EE] flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#005CB9]">
                          {siteConfig.wordmark}
                        </p>
                        <p className="font-display text-xl font-extrabold text-[#081B33]">
                          {siteConfig.proprietor.name}
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-[#526277]">
                          {siteConfig.proprietor.role} · {siteConfig.locationShort}
                        </p>
                      </div>
                      <p className="text-xs font-medium text-[#081B33] sm:text-right">
                        {siteConfig.tagline}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {siteConfig.contact.whatsappEnabled && (
                        <Button asChild variant="accent" size="default">
                          <a
                            href={siteConfig.contact.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            <span>WhatsApp Direct</span>
                          </a>
                        </Button>
                      )}
                      <Button asChild variant="glass" size="default">
                        <a href={`mailto:${siteConfig.contact.email}`}>
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Email Direct</span>
                        </a>
                      </Button>
                    </div>
                  </Card>
                </Spatial3DCard>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
