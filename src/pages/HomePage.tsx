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
  Handshake,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { ACCESSORY_CATEGORIES } from "../data/accessoriesCatalog";
import { SeoHead } from "../components/SeoHead";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { VerifiedStatChips } from "../components/VerifiedStatChips";
import { FadeUp, LiftCard } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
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

      {/* 1. Hero Showroom */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pt-3 sm:pt-5 pb-6 sm:pb-10">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-hero-surface">
            {/* Architectural 4-Part Metadata Sub-Header Strip */}
            <div className="grid grid-cols-2 items-center gap-3 border-b border-[#DCE4EE] px-4 py-3 sm:px-10 sm:py-4 md:grid-cols-4">
              <div className="text-left">
                <p className="font-display text-xs sm:text-sm font-bold leading-tight text-[#081B33]">
                  Apparel &amp; Garment
                  <span className="block text-[#526277] font-semibold">
                    Accessories
                  </span>
                </p>
              </div>

              {/* Geometric Emblem Echoing the Slanted TRM Logo */}
              <div className="hidden md:flex justify-center">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F7FA] border border-[#DCE4EE] shadow-[0_3px_0_#D5E0EE]"
                >
                  <svg
                    width="22"
                    height="18"
                    viewBox="0 0 22 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M3 2H20L18.5 5H1.5L3 2Z" fill="#081B33" />
                    <path d="M5.2 5H8.6L4.6 16H1.2L5.2 5Z" fill="#081B33" />
                    <path d="M10.1 7H13.5L10.3 16H6.9L10.1 7Z" fill="#005CB9" />
                    <path d="M15.1 7H18.5L15.3 16H11.9L15.1 7Z" fill="#081B33" />
                  </svg>
                </span>
              </div>

              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-[#081B33]">
                  {siteConfig.locationShort}
                  <span className="block font-normal text-[#526277]">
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

            {/* Hero Headline + Studio Gallery */}
            <div className="px-4 pt-5 pb-6 sm:px-10 sm:pt-7 sm:pb-9">
              <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                    {siteConfig.locationShort} · {siteConfig.tagline}
                  </p>
                  <h1 className="mt-1.5 sm:mt-2 max-w-3xl font-display text-[30px] sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.07] sm:leading-[1.03] text-[#081B33] text-balance">
                    Your Trusted Partner in{" "}
                    <span className="trm-accent-gradient-text">
                      Garments Accessories
                    </span>
                  </h1>
                </div>

                <div className="lg:col-span-4 space-y-3.5 sm:space-y-4">
                  <p className="text-sm sm:text-base leading-relaxed text-[#526277] text-balance">
                    {siteConfig.subTagline}. Built around responsive buyer care,
                    verified sampling, and on-time delivery from Dhaka.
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
                        <ArrowRight
                          className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0"
                          aria-hidden="true"
                        />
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
              <VerifiedStatChips className="mt-4 sm:mt-5 justify-start" />

              {/* Photorealistic 3-Card Studio Gallery */}
              <div className="mt-6 sm:mt-8">
                <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-[#526277] md:hidden">
                  <span>Sourcing Showcase</span>
                  <span>Swipe 01–03 &rarr;</span>
                </div>
                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0 text-left">
                  {siteConfig.heroShowcases.map((item, idx) => (
                    <Spatial3DCard
                      key={item.id}
                      className="min-w-[82%] sm:min-w-[58%] md:min-w-0 snap-start"
                    >
                      <div className="group relative h-full overflow-hidden rounded-2xl bg-[#F4F7FA] border border-[#DCE4EE] border-b-[3px] border-b-[#C8D5E6] shadow-[0_14px_30px_-18px_rgba(8,27,51,0.16)] transition-colors hover:border-[#005CB9]/35">
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2F7]">
                          <img
                            src={item.image}
                            alt={item.alt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="bg-white px-4 py-3.5 border-t border-[#DCE4EE]">
                          <div className="flex items-center justify-between gap-2">
                            <h2 className="font-display text-sm font-bold text-[#081B33]">
                              {item.title}
                            </h2>
                            <span className="font-display text-xs font-bold text-[#005CB9] tabular-nums">
                              0{idx + 1}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#526277] line-clamp-1">
                            {item.caption}
                          </p>
                        </div>
                      </div>
                    </Spatial3DCard>
                  ))}
                </div>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 2. Client Satisfaction & Buyer Assurance */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-4 sm:py-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-7 sm:px-10 sm:py-11">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between pb-6 border-b border-[#DCE4EE]">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                    Client Satisfaction First
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#081B33] text-balance">
                    Why Buyers Keep Sourcing With{" "}
                    <span className="trm-accent-gradient-text">
                      TRM Sourcing
                    </span>
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#526277]">
                  <Handshake
                    className="h-4 w-4 text-[#005CB9] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Direct merchandising accountability on every order</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {siteConfig.clientGuarantees.map((item) => (
                  <Spatial3DCard key={item.id} className="h-full">
                    <Card className="h-full p-5 bg-[#F4F7FA]/75 hover:border-[#005CB9]/35 transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xs font-bold tracking-wider text-[#005CB9] tabular-nums">
                          {item.step}
                        </span>
                        <span className="h-1.5 w-6 rounded-full bg-[#005CB9]/25" />
                      </div>
                      <h3 className="mt-3 font-display text-base font-bold text-[#081B33]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#526277]">
                        {item.description}
                      </p>
                    </Card>
                  </Spatial3DCard>
                ))}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 3. Spatial Capabilities Bento Grid */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-4 sm:py-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-7 sm:px-10 sm:py-12">
              <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-end pb-6 sm:pb-8 border-b border-[#DCE4EE]">
                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                    Core Capabilities
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#081B33] text-balance">
                    Structured Sourcing for{" "}
                    <span className="trm-accent-gradient-text">
                      Apparel Production
                    </span>
                  </h2>
                </div>
                <div className="lg:col-span-6 lg:text-right space-y-3">
                  <p className="text-sm leading-relaxed text-[#526277] lg:ml-auto lg:max-w-lg">
                    TRM Sourcing coordinates trims, accessories, and apparel
                    manufacturing in Dhaka with clear specifications, consistent
                    sampling, and dependable follow-through.
                  </p>
                  <Link
                    to="/company"
                    className="inline-flex min-h-[40px] sm:min-h-0 items-center gap-1.5 text-sm font-semibold text-[#005CB9] hover:text-[#081B33] transition-colors"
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
                    <Spatial3DCard key={cap.id} className={cap.span}>
                      <Card className="h-full p-5 sm:p-6 bg-[#F4F7FA]/75 hover:border-[#005CB9]/35 transition-colors">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF4FC] text-[#005CB9] border border-[#005CB9]/20 shadow-[0_3px_0_rgba(0,92,185,0.16)]">
                            <IconComponent
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="font-display text-xs font-bold tracking-wider text-[#526277] tabular-nums">
                            {cap.number}
                          </span>
                        </div>
                        <h3 className="mt-4 sm:mt-5 font-display text-lg font-bold text-[#081B33]">
                          {cap.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                          {cap.description}
                        </p>
                      </Card>
                    </Spatial3DCard>
                  );
                })}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 4. Deep Logo Navy 3D Process Panel */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-4 sm:py-6">
        <FadeUp>
          <div className="rounded-3xl trm-3d-dark-panel text-white px-5 py-8 sm:px-12 sm:py-14">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4 space-y-4">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#60A5FA]">
                  Sourcing Workflow
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
                  Clear Process, Continuous Supply
                </h2>
                <p className="text-sm leading-relaxed text-[#C7D3E3]">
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
                  <LiftCard key={step.step}>
                    <div className="h-full rounded-2xl bg-white/[0.06] border border-white/14 border-b-[3px] border-b-black/45 p-4 sm:p-5 transition-colors hover:bg-white/[0.09] shadow-[0_14px_28px_-14px_rgba(4,13,24,0.6)]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-wide text-[#60A5FA]">
                          {step.tag}
                        </span>
                        <span className="font-display text-sm font-bold text-[#60A5FA] tabular-nums">
                          {step.step}
                        </span>
                      </div>
                      <h3 className="mt-3 sm:mt-4 font-display text-base font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#C7D3E3]">
                        {step.detail}
                      </p>
                    </div>
                  </LiftCard>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* 5. Interactive Sourcing Divisions */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-4 sm:py-6">
        <FadeUp>
          <div className="text-center max-w-2xl mx-auto px-2">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
              Business Divisions
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#081B33] text-balance">
              Focused Support Across{" "}
              <span className="trm-accent-gradient-text">Every Stage</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Sourcing divisions"
            className="mt-6 sm:mt-7 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 px-1"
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
                  className={`min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9] ${
                    isSelected
                      ? "bg-[#081B33] text-white shadow-[0_4px_0_#040E1C,0_10px_22px_-8px_rgba(8,27,51,0.42)]"
                      : "bg-white text-[#354860] hover:text-[#081B33] border border-[#DCE4EE] shadow-[0_3px_0_#C8D5E6]"
                  }`}
                >
                  {div.label}
                </button>
              );
            })}
          </div>

          <CrosshairFrame className="mt-4 sm:mt-5 rounded-3xl trm-editorial-card">
            <div className="grid grid-cols-1 gap-6 sm:gap-8 p-5 sm:p-10 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-5 sm:space-y-6">
                <div className="space-y-3 sm:space-y-4">
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                    {activeDivision.label}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                    {activeDivision.headline}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#526277]">
                    {activeDivision.summary}
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {activeDivision.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#081B33]"
                      >
                        <Check
                          className="h-4 w-4 text-[#005CB9] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {activeDivision.id === "trims" && (
                    <div className="pt-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#526277]">
                        Accessory Categories
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {ACCESSORY_CATEGORIES.filter(
                          (cat) => cat.id !== "all"
                        ).map((cat) => (
                          <Link
                            key={cat.id}
                            to={`/products?category=${cat.id}`}
                            className="inline-flex min-h-[38px] items-center border border-[#D4DFEC] border-b-[2px] border-b-[#C2D1E3] bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#081B33] hover:border-[#081B33] hover:bg-[#081B33] hover:text-white transition-colors"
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
                <Spatial3DCard depth="medium" className="h-full">
                  <div className="h-full min-h-[220px] sm:min-h-[260px] overflow-hidden rounded-2xl border border-[#DCE4EE] border-b-[3px] border-b-[#C8D5E6] bg-[#F4F7FA] shadow-[0_18px_36px_-18px_rgba(8,27,51,0.18)]">
                    <img
                      src={activeDivisionImage.image}
                      alt={activeDivisionImage.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Spatial3DCard>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 6. Discover More About TRM Sourcing */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-4 sm:py-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-7 sm:px-10 sm:py-11">
              <div className="max-w-2xl pb-6 border-b border-[#DCE4EE]">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                  Explore Further
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33] text-balance">
                  Get to Know Our Team, Products &amp; Initiatives
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {siteConfig.companyStoryHighlights.map((story) => (
                  <Spatial3DCard key={story.id} className="h-full">
                    <Card className="h-full p-5 bg-[#F4F7FA]/75 flex flex-col justify-between hover:border-[#005CB9]/35 transition-colors">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#005CB9]">
                          {story.kicker}
                        </p>
                        <h3 className="mt-2 font-display text-lg font-bold text-[#081B33]">
                          {story.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#526277]">
                          {story.summary}
                        </p>
                      </div>
                      <Link
                        to={story.path}
                        className="mt-5 inline-flex min-h-[40px] sm:min-h-0 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-[#081B33] hover:text-[#005CB9] transition-colors"
                      >
                        <span>{story.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </Card>
                  </Spatial3DCard>
                ))}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 7. Logo Cobalt Conversion Banner */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-5 sm:py-8">
        <FadeUp>
          <div className="rounded-3xl bg-gradient-to-br from-[#005CB9] via-[#004D9E] to-[#003978] border border-[#4EA1FF]/30 border-b-[4px] border-b-[#002652] px-5 py-8 sm:px-12 sm:py-14 text-white shadow-[0_26px_62px_-20px_rgba(0,92,185,0.45)]">
            <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#C8E0FF]">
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
                  className="bg-[#081B33] text-white hover:bg-[#0F2A4D]"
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
                    className="bg-white text-[#081B33] hover:bg-[#F4F7FA] border-b-[3px] border-b-[#C8D5E6]"
                  >
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#005CB9]"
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
