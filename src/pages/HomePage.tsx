import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Mail,
  MessageCircle,
  ShieldCheck,
  Layers,
  Clock,
  Leaf,
  Compass,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { ACCESSORY_CATEGORIES } from "../data/accessoriesCatalog";
import { formatWhatsAppLink } from "../utils/siteLogic";
import { SeoHead } from "../components/SeoHead";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { VerifiedStatChips } from "../components/VerifiedStatChips";
import { FadeUp, LiftCard } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const capabilityIcons = {
  "competitive-sourcing": Layers,
  "quality-control": ShieldCheck,
  "reliable-scheduling": Clock,
  "sustainable-materials": Leaf,
  "end-to-end-coordination": Compass,
} as const;

export function HomePage() {
  const [activeDivisionId, setActiveDivisionId] = useState(
    siteConfig.divisions[0].id
  );

  const activeDivision =
    siteConfig.divisions.find((d) => d.id === activeDivisionId) ??
    siteConfig.divisions[0];

  const activeDivisionImage =
    activeDivision.id === "trims"
      ? siteConfig.heroShowcases[0]
      : activeDivision.id === "apparel"
      ? siteConfig.heroShowcases[1]
      : siteConfig.heroShowcases[2];

  return (
    <>
      <SeoHead path="/" />

      {/* 1. Editorial Gallery Hero */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pt-3 sm:pt-5 pb-6 sm:pb-10">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white shadow-[0_20px_60px_-28px_rgba(20,20,22,0.14)]">
            {/* Template-Inspired 4-Part Editorial Metadata Sub-Header Strip */}
            <div className="grid grid-cols-2 items-center gap-3 border-b border-[#E4E4E0] px-4 py-3 sm:px-10 sm:py-4 md:grid-cols-4">
              <div className="text-left">
                <p className="font-display text-xs sm:text-sm font-bold leading-tight text-[#141416]">
                  Apparel &amp; Garment
                  <span className="block text-[#5A5A62] font-semibold">
                    Accessories
                  </span>
                </p>
              </div>

              <div className="hidden md:flex justify-center">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141416] text-white"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="2" y="2" width="4" height="4" fill="currentColor" />
                    <rect x="10" y="2" width="4" height="4" fill="currentColor" />
                    <rect x="6" y="6" width="4" height="4" fill="#F04E23" />
                    <rect x="2" y="10" width="4" height="4" fill="currentColor" />
                    <rect x="10" y="10" width="4" height="4" fill="currentColor" />
                    <rect x="14" y="6" width="2" height="4" fill="currentColor" />
                  </svg>
                </span>
              </div>

              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-[#141416]">
                  {siteConfig.locationShort}
                  <span className="block font-normal text-[#5A5A62]">
                    {siteConfig.tagline}
                  </span>
                </p>
              </div>

              <div className="flex justify-end">
                <Button
                  asChild
                  variant="accent"
                  size="sm"
                  className="min-h-[40px] px-4 sm:px-5"
                >
                  <Link to="/contact">
                    <span>Request Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Hero Headline & Showcase Gallery */}
            <div className="px-4 pt-6 pb-7 sm:px-12 sm:pt-14 sm:pb-12">
              <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#C93B14]">
                    {siteConfig.locationShort} · {siteConfig.tagline}
                  </p>
                  <h1 className="mt-2 sm:mt-3 max-w-3xl font-display text-[30px] sm:text-5xl lg:text-[60px] font-extrabold tracking-tight leading-[1.07] sm:leading-[1.03] text-[#141416] text-balance">
                    Your Trusted Partner in{" "}
                    <span className="trm-accent-gradient-text">
                      Garments Accessories
                    </span>
                  </h1>
                </div>

                <div className="lg:col-span-4 space-y-4 sm:space-y-5">
                  <p className="text-sm sm:text-base leading-relaxed text-[#5A5A62] text-balance">
                    {siteConfig.subTagline}. Direct sourcing of woven labels,
                    trims, fasteners, packaging, and apparel production from
                    Dhaka.
                  </p>
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                    <Button
                      asChild
                      variant="default"
                      size="lg"
                      className="w-full sm:w-auto px-3 sm:px-7 gap-1.5 sm:gap-2 text-[13px] sm:text-sm"
                    >
                      <Link to="/products">
                        <span>Explore Products</span>
                        <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="glass"
                      size="lg"
                      className="w-full sm:w-auto px-3 sm:px-7 text-[13px] sm:text-sm"
                    >
                      <Link to="/company">About Company</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Verified-only stat chips (renders nothing while verified: false) */}
              <VerifiedStatChips className="mt-6 sm:mt-8 justify-start" />

              {/* Mobile swipe cue + Horizontal Snap Carousel on mobile / 3-column Grid on desktop */}
              <div className="mt-7 sm:mt-10">
                <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-[#5A5A62] md:hidden">
                  <span>Sourcing Showcase</span>
                  <span>Swipe 01–03 &rarr;</span>
                </div>
                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0 text-left">
                  {siteConfig.heroShowcases.map((item, idx) => (
                    <LiftCard
                      key={item.id}
                      className="min-w-[82%] sm:min-w-[58%] md:min-w-0 snap-start"
                    >
                      <div className="group relative h-full overflow-hidden rounded-2xl bg-[#F8F8F6] border border-[#E4E4E0] transition-colors hover:border-[#141416]/25">
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1F1EE]">
                          <img
                            src={item.image}
                            alt={item.alt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="bg-white px-4 py-3.5 border-t border-[#E4E4E0]">
                          <div className="flex items-center justify-between gap-2">
                            <h2 className="font-display text-sm font-bold text-[#141416]">
                              {item.title}
                            </h2>
                            <span className="font-display text-xs font-bold text-[#C93B14] tabular-nums">
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#5A5A62] line-clamp-1">
                            {item.caption}
                          </p>
                        </div>
                      </div>
                    </LiftCard>
                  ))}
                </div>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 2. Capabilities Bento Grid */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-5 sm:py-8">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white shadow-[0_14px_40px_-24px_rgba(20,20,22,0.1)]">
            <div className="px-4 py-7 sm:px-10 sm:py-12">
              <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-end pb-6 sm:pb-8 border-b border-[#E4E4E0]">
                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#C93B14]">
                    Core Capabilities
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#141416] text-balance">
                    Structured Sourcing for{" "}
                    <span className="trm-accent-gradient-text">
                      Apparel Production
                    </span>
                  </h2>
                </div>
                <div className="lg:col-span-6 lg:text-right space-y-3">
                  <p className="text-sm leading-relaxed text-[#5A5A62] lg:ml-auto lg:max-w-lg">
                    TRM Sourcing coordinates trims, accessories, and apparel
                    manufacturing in Dhaka with clear specifications, consistent
                    sampling, and dependable follow-through.
                  </p>
                  <Link
                    to="/company"
                    className="inline-flex min-h-[40px] sm:min-h-0 items-center gap-1.5 text-sm font-semibold text-[#C93B14] hover:text-[#141416] transition-colors"
                  >
                    <span>About TRM Sourcing</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-6">
                {siteConfig.capabilities.map((cap) => {
                  const IconComponent =
                    capabilityIcons[cap.id as keyof typeof capabilityIcons] ??
                    Layers;
                  return (
                    <LiftCard key={cap.id} className={cap.span}>
                      <Card className="h-full p-5 sm:p-6 bg-[#F8F8F6]/65 border-[#E4E4E0] hover:border-[#141416]/25 transition-colors">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EE] text-[#C93B14] border border-[#F04E23]/15">
                            <IconComponent
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="font-display text-xs font-bold tracking-wider text-[#5A5A62] tabular-nums">
                            {cap.number}
                          </span>
                        </div>
                        <h3 className="mt-4 sm:mt-5 font-display text-lg font-bold text-[#141416]">
                          {cap.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5A5A62]">
                          {cap.description}
                        </p>
                      </Card>
                    </LiftCard>
                  );
                })}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 3. Dark Charcoal Contrast Process Panel */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-5 sm:py-8">
        <FadeUp>
          <div className="rounded-3xl bg-[#141416] text-white px-5 py-8 sm:px-12 sm:py-14 shadow-[0_24px_60px_-18px_rgba(20,20,22,0.45)] border border-white/10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4 space-y-4">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#FF7A55]">
                  Sourcing Workflow
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
                  Clear Process, Continuous Supply
                </h2>
                <p className="text-sm leading-relaxed text-[#C4C4CC]">
                  Every order follows a documented four-stage workflow from tech
                  pack review to bulk inspection and factory delivery.
                </p>
                <div className="pt-1">
                  <Button
                    asChild
                    variant="accent"
                    size="default"
                    className="w-full sm:w-auto"
                  >
                    <Link to="/contact">
                      <span>Send Specification</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-3.5 sm:gap-4 sm:grid-cols-2">
                {siteConfig.processSteps.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-2xl bg-white/[0.05] border border-white/12 p-4 sm:p-5 transition-colors hover:bg-white/[0.08]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-wide text-[#FF7A55]">
                        {step.tag}
                      </span>
                      <span className="font-display text-sm font-bold text-[#FF7A55] tabular-nums">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="mt-3 sm:mt-4 font-display text-base font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#C4C4CC]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* 4. Interactive Sourcing Divisions */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-5 sm:py-8">
        <FadeUp>
          <div className="text-center max-w-2xl mx-auto px-2">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#C93B14]">
              Business Divisions
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#141416] text-balance">
              Focused Support Across{" "}
              <span className="trm-accent-gradient-text">Every Stage</span>
            </h2>
          </div>

          {/* Horizontal Scroll-Safe Touch Tab Controls */}
          <div
            role="tablist"
            aria-label="Sourcing divisions"
            className="mt-6 sm:mt-7 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 px-1"
          >
            {siteConfig.divisions.map((div) => {
              const isSelected = div.id === activeDivisionId;
              return (
                <button
                  key={div.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDivisionId(div.id)}
                  className={`min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23] ${
                    isSelected
                      ? "bg-[#141416] text-white shadow-[0_8px_20px_-6px_rgba(20,20,22,0.35)]"
                      : "bg-white text-[#3A3A40] hover:text-[#141416] border border-[#E4E4E0]"
                  }`}
                >
                  {div.label}
                </button>
              );
            })}
          </div>

          <CrosshairFrame className="mt-5 sm:mt-6 rounded-3xl trm-editorial-card">
            <div className="grid grid-cols-1 gap-6 sm:gap-8 p-5 sm:p-10 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-5 sm:space-y-6">
                <div className="space-y-3 sm:space-y-4">
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#C93B14]">
                    {activeDivision.label}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141416]">
                    {activeDivision.headline}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#5A5A62]">
                    {activeDivision.summary}
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {activeDivision.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#141416]"
                      >
                        <Check
                          className="h-4 w-4 text-[#C93B14] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {activeDivision.id === "trims" && (
                    <div className="pt-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5A5A62]">
                        Accessory Categories
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {ACCESSORY_CATEGORIES.filter(
                          (cat) => cat.id !== "all"
                        ).map((cat) => (
                          <Link
                            key={cat.id}
                            to={`/products?category=${cat.id}`}
                            className="inline-flex min-h-[38px] items-center border border-[#D6D6D0] bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#141416] hover:border-[#141416] hover:bg-[#141416] hover:text-white transition-colors"
                          >
                            {cat.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <Button
                    asChild
                    variant="accent"
                    size="default"
                    className="w-full sm:w-auto"
                  >
                    <Link to={activeDivision.ctaPath}>
                      <span>{activeDivision.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[220px] sm:min-h-[260px] overflow-hidden rounded-2xl border border-[#E4E4E0] bg-[#F6F6F4]">
                  <img
                    src={activeDivisionImage.image}
                    alt={activeDivisionImage.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 5. Editorial Vermilion Conversion Banner */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-5 sm:py-8">
        <FadeUp>
          <div className="rounded-3xl bg-gradient-to-br from-[#F04E23] via-[#E5441A] to-[#C6350E] px-5 py-8 sm:px-12 sm:py-14 text-white shadow-[0_24px_60px_-20px_rgba(240,78,35,0.45)]">
            <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-semibold tracking-[0.06em] text-white/90">
                  {siteConfig.tagline}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                  Ready to Discuss Your Upcoming Order?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-white/90 max-w-xl">
                  Share your bill of materials, trim requirements, or sampling
                  schedule with our Dhaka team for prompt costing and lead-time
                  feedback.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-end justify-end gap-2.5 sm:gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#141416] text-white hover:bg-[#2A2A30]"
                >
                  <Link to="/contact">
                    <span>Request Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-[#141416] hover:bg-[#F6F6F4]"
                  >
                    <a
                      href={formatWhatsAppLink(siteConfig.contact.phone1)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#C93B14]"
                        aria-hidden="true"
                      />
                      <span>WhatsApp</span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    className="bg-white/15 text-white border border-white/30 hover:bg-white/25"
                  >
                    <a href={`mailto:${siteConfig.contact.email}`}>
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email Us</span>
                    </a>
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
