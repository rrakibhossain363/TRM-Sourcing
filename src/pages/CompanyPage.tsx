import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const companyValues = [
  {
    number: "01",
    title: "Trust",
    detail:
      "Honest costing breakdowns, clear mill documentation, and straightforward communication from initial sample inquiry to dispatch.",
  },
  {
    number: "02",
    title: "Reliability",
    detail:
      "Structured vendor follow-up in Dhaka so trims, labels, hardware, and packaging reach garment lines on schedule.",
  },
  {
    number: "03",
    title: "Quality",
    detail:
      "Physical swatch checks, Pantone shade matching, and inline finishing inspections tailored to buyer satisfaction.",
  },
];

export function CompanyPage() {
  return (
    <>
      <SeoHead path="/company" />
      <PageHero
        kicker="About TRM Sourcing"
        titlePrefix="Built on"
        titleAccent="Trust. Reliability. Quality."
        description="Based in Dhaka, Bangladesh, TRM Sourcing supports apparel brands and garment manufacturers with dependable trims, accessories, and attentive production coordination."
        breadcrumbLabel="Company"
        actions={
          <>
            <Button asChild variant="accent" size="lg">
              <Link to="/owner">
                <span>Meet the Proprietor</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg">
              <Link to="/products">Explore Products</Link>
            </Button>
          </>
        }
      />

      {/* Company Overview & Brand Identity */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-8">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                  Dhaka Merchandising Desk
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                  Your Sustainable Sourcing Partner in Apparel &amp; Accessories
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#526277]">
                  TRM Sourcing operates from Mohammadpur, Dhaka, serving as a
                  responsive bridge between international buyers, buying houses,
                  and garment accessory producers. Our approach prioritizes buyer
                  peace of mind: accurate proto samples, verified trim shades,
                  and direct leadership oversight from inquiry to carton packing.
                </p>
                <div className="pt-2 flex items-start gap-2.5 text-sm text-[#081B33]">
                  <MapPin
                    className="h-4 w-4 text-[#005CB9] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.address}</span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Spatial3DCard depth="medium">
                  <Card className="p-6 bg-[#F4F7FA] flex flex-col items-center justify-center text-center">
                    <div className="w-full max-w-xs overflow-hidden rounded-xl bg-white p-4 border border-[#DCE4EE]">
                      <img
                        src={siteConfig.logoImage}
                        alt="TRM Sourcing monogram mark"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-contain brightness-[1.12] contrast-[1.25] mix-blend-multiply"
                      />
                    </div>
                    <p className="mt-4 font-display text-sm font-bold text-[#081B33]">
                      {siteConfig.wordmark}
                    </p>
                    <p className="text-xs text-[#526277]">{siteConfig.tagline}</p>
                  </Card>
                </Spatial3DCard>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* Core Principles */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-8">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 space-y-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                  Client-Centered Standards
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                  How We Protect Client Satisfaction
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {companyValues.map((value) => (
                  <Spatial3DCard key={value.number} className="h-full">
                    <Card className="h-full p-6 bg-[#F4F7FA]/80">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xs font-bold text-[#005CB9] tabular-nums">
                          {value.number}
                        </span>
                        <CheckCircle2
                          className="h-4 w-4 text-[#005CB9]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-[#081B33]">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                        {value.detail}
                      </p>
                    </Card>
                  </Spatial3DCard>
                ))}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* Proprietor Spotlight & Discovery Links */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <div className="rounded-3xl trm-3d-dark-panel text-white p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <div className="mx-auto max-w-[240px] lg:max-w-none overflow-hidden rounded-2xl border border-white/15 aspect-[3/4] bg-[#0B223D]">
                  <img
                    src={siteConfig.proprietor.photo}
                    alt={`${siteConfig.proprietor.name} — ${siteConfig.proprietor.role}, ${siteConfig.companyName}`}
                    className="h-full w-full object-cover object-[50%_22%]"
                  />
                </div>
              </div>
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#60A5FA]">
                  Direct Leadership
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Led Personally by {siteConfig.proprietor.name}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#C7D3E3] max-w-2xl">
                  Instead of routing buyer inquiries through disconnected call
                  centers, every order at TRM Sourcing receives hands-on attention
                  from our founder—from reviewing your trim tech pack to
                  confirming dispatch timelines.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Button asChild variant="accent" size="default">
                    <Link to="/owner">
                      <span>View Owner Profile</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="default"
                    className="bg-white/10 text-white border border-white/25 hover:bg-white/20"
                  >
                    <Link to="/projects">Explore Special Projects</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>
    </>
  );
}
