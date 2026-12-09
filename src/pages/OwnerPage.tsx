import { useState } from "react";
import { Link } from "react-router-dom";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Copy,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import {
  founderPortfolio,
  type FounderGalleryPhoto,
} from "../data/founderPortfolio";
import { SeoHead } from "../components/SeoHead";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const offeringIcons = {
  "accessories-sourcing": Layers,
  "commercial-export": ShieldCheck,
  "research-ventures": Sparkles,
} as const;

const photoCategories: Array<
  "All" | FounderGalleryPhoto["category"]
> = [
  "All",
  "Leadership & Academic",
  "Family & Celebrations",
  "Travel & Outdoors",
  "Architecture & Lens",
];

export function OwnerPage() {
  const [bioMode, setBioMode] = useState<"short" | "long">("short");
  const [photoFilter, setPhotoFilter] = useState<
    "All" | FounderGalleryPhoto["category"]
  >("All");
  const [selectedPhoto, setSelectedPhoto] =
    useState<FounderGalleryPhoto | null>(null);
  const [copiedBio, setCopiedBio] = useState(false);

  const visiblePhotos =
    photoFilter === "All"
      ? founderPortfolio.photoStoryGallery
      : founderPortfolio.photoStoryGallery.filter(
          (p) => p.category === photoFilter
        );

  const handleCopyShortBio = async () => {
    try {
      await navigator.clipboard.writeText(
        founderPortfolio.shortBioParagraphs.join("\n\n")
      );
      setCopiedBio(true);
      window.setTimeout(() => setCopiedBio(false), 2200);
    } catch {
      setCopiedBio(false);
    }
  };

  return (
    <>
      <SeoHead path="/owner" />

      {/* 1. Split Editorial Hero Section */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pt-3 sm:pt-5 pb-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-hero-surface">
            <div className="px-4 py-6 sm:px-10 sm:py-10">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs text-[#526277]"
              >
                <Link
                  to="/"
                  className="hover:text-[#005CB9] transition-colors"
                >
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-[#081B33]">
                  Owner Profile
                </span>
              </nav>

              <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#005CB9]">
                    {founderPortfolio.hero.kicker}
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.06] text-[#081B33] text-balance">
                    {founderPortfolio.hero.headline}{" "}
                    <span className="trm-accent-gradient-text">— Founder</span>
                  </h1>
                  <p className="text-base sm:text-lg font-medium leading-relaxed text-[#081B33]/90 max-w-2xl">
                    {founderPortfolio.hero.subheadline}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#526277] max-w-2xl">
                    {founderPortfolio.hero.shortBio}
                  </p>

                  {/* Key Credentials Row */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 pt-1">
                    <div className="rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#005CB9]">
                        Education
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#081B33]">
                        BBA Finance · EWU (2025)
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#005CB9]">
                        Domain
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#081B33]">
                        Commercial Export &amp; Trims
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#005CB9]">
                        Milestone
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#081B33]">
                        Guinness World Record (2016)
                      </p>
                    </div>
                  </div>

                  {/* Primary Action Row */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Button asChild variant="accent" size="lg">
                      <a href={`mailto:${founderPortfolio.businessEmail}`}>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Email Direct</span>
                      </a>
                    </Button>
                    {siteConfig.contact.whatsappEnabled && (
                      <Button asChild variant="default" size="lg">
                        <a
                          href={siteConfig.contact.whatsappUrl}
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
                    )}
                    <Button asChild variant="glass" size="lg">
                      <a
                        href={founderPortfolio.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                        <span>LinkedIn</span>
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <Spatial3DCard depth="medium">
                    <Card className="p-3.5 sm:p-5 bg-[#F4F7FA] space-y-3.5">
                      <div className="mx-auto w-full overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white aspect-[3/4]">
                        <img
                          src={founderPortfolio.hero.primaryPortrait}
                          alt={`${siteConfig.proprietor.name} — ${siteConfig.proprietor.role}, ${siteConfig.companyName}`}
                          className="h-full w-full object-cover object-[50%_22%]"
                        />
                      </div>
                      <div className="rounded-xl bg-white px-4 py-3 border border-[#DCE4EE] flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#005CB9]">
                            {siteConfig.wordmark}
                          </p>
                          <p className="font-display text-base font-extrabold text-[#081B33]">
                            {siteConfig.proprietor.name}
                          </p>
                          <p className="text-xs text-[#526277]">
                            {siteConfig.proprietor.role} ·{" "}
                            {siteConfig.locationShort}
                          </p>
                        </div>
                        <span className="text-[11px] font-semibold text-[#081B33] text-right">
                          {siteConfig.tagline}
                        </span>
                      </div>
                    </Card>
                  </Spatial3DCard>
                </div>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 2. Institutional Associations & Highlights Bar */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-6 sm:px-10 sm:py-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE4EE] pb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#526277]">
                  Verified Background &amp; Institutional Experience
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {founderPortfolio.credentialsBar.map((item) => (
                    <span
                      key={item}
                      className="text-xs sm:text-sm font-semibold text-[#081B33]/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {founderPortfolio.pullQuotes.map((pq) => (
                  <Card
                    key={pq.attribution}
                    className="p-5 sm:p-6 bg-[#F4F7FA]/80 border-[#DCE4EE] flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <Quote
                        className="h-5 w-5 text-[#005CB9] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-relaxed text-[#081B33]">
                        {pq.quote}
                      </p>
                    </div>
                    <div className="border-t border-[#DCE4EE] pt-3 flex items-center justify-between gap-2 text-xs">
                      <span className="font-display font-bold text-[#081B33]">
                        {pq.attribution}
                      </span>
                      <span className="text-[#526277]">{pq.detail}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 3. How I Can Help You — Core Offerings (3-Column Grid) */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-7 sm:px-10 sm:py-10 space-y-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                  How I Can Help You
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                  Focused Support Across Sourcing, Export Commercial &amp;
                  Research
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {founderPortfolio.offerings.map((offering) => {
                  const Icon =
                    offeringIcons[
                      offering.id as keyof typeof offeringIcons
                    ] ?? Layers;
                  return (
                    <Spatial3DCard key={offering.id} className="h-full">
                      <Card className="h-full p-6 bg-[#F4F7FA]/75 flex flex-col justify-between hover:border-[#005CB9]/35 transition-colors">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF4FC] text-[#005CB9] border border-[#005CB9]/20 shadow-[0_3px_0_rgba(0,92,185,0.16)]">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="font-display text-xs font-bold text-[#526277] tabular-nums">
                              {offering.number}
                            </span>
                          </div>
                          <h3 className="mt-4 font-display text-lg font-bold text-[#081B33]">
                            {offering.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                            {offering.description}
                          </p>
                        </div>

                        <Link
                          to={offering.ctaPath}
                          className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-[#005CB9] hover:text-[#081B33] transition-colors"
                        >
                          <span>{offering.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </Card>
                    </Spatial3DCard>
                  );
                })}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 4. About / Story Section — Short Bio, Long Bio, Milestones & Education */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-7 sm:px-10 sm:py-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Column: Candid Portrait, Mentorship Frame & Competencies */}
              <div className="lg:col-span-5 space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] aspect-[4/5]">
                    <img
                      src={founderPortfolio.hero.candidPortrait}
                      alt="Candid portrait of Rakib Hossain in sunlit Dhaka setting"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA] aspect-[4/5]">
                    <img
                      src={founderPortfolio.hero.mentorPortrait}
                      alt="Rakib Hossain with faculty advisor Dr. Abul H.M.G. Azam at East West University"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                <Card className="p-5 bg-[#F4F7FA]/80 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#005CB9]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>Core Competencies</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {founderPortfolio.competencies.map((comp) => (
                      <div
                        key={comp}
                        className="flex items-center gap-2 rounded-lg border border-[#DCE4EE] bg-white px-3 py-2 text-xs font-medium text-[#081B33]"
                      >
                        <Check
                          className="h-3.5 w-3.5 text-[#005CB9] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{comp}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#DCE4EE] pt-4 space-y-2 text-xs text-[#526277]">
                    <p>
                      <span className="font-semibold text-[#081B33]">
                        Software &amp; Systems:{" "}
                      </span>
                      {founderPortfolio.toolsAndCerts.software.join(" · ")}
                    </p>
                    <p>
                      <span className="font-semibold text-[#081B33]">
                        Certifications:{" "}
                      </span>
                      {founderPortfolio.toolsAndCerts.certifications.join(" · ")}
                    </p>
                    <p>
                      <span className="font-semibold text-[#081B33]">
                        Languages:{" "}
                      </span>
                      {founderPortfolio.toolsAndCerts.languages.join(" · ")}
                    </p>
                  </div>
                </Card>

                <Card className="p-5 bg-[#081B33] text-white space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#60A5FA]">
                    Notable Achievement
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold leading-snug">
                    {founderPortfolio.toolsAndCerts.achievement}
                  </p>
                </Card>
              </div>

              {/* Right Column: Short / Long Bio Toggle + Experience + Education */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#DCE4EE] pb-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                      About &amp; Biography
                    </p>
                    <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                      Background, Experience &amp; Education
                    </h2>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Biography length"
                    className="inline-flex rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] p-1 self-start sm:self-auto"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={bioMode === "short"}
                      onClick={() => setBioMode("short")}
                      className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        bioMode === "short"
                          ? "bg-[#081B33] text-white"
                          : "text-[#526277] hover:text-[#081B33]"
                      }`}
                    >
                      Short Bio
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={bioMode === "long"}
                      onClick={() => setBioMode("long")}
                      className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        bioMode === "long"
                          ? "bg-[#081B33] text-white"
                          : "text-[#526277] hover:text-[#081B33]"
                      }`}
                    >
                      Long Bio
                    </button>
                  </div>
                </div>

                <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#526277]">
                  {(bioMode === "short"
                    ? founderPortfolio.shortBioParagraphs
                    : founderPortfolio.longBioParagraphs
                  ).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {/* Experience Timeline */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#081B33]">
                    <Briefcase
                      className="h-4 w-4 text-[#005CB9]"
                      aria-hidden="true"
                    />
                    <span>Professional Experience</span>
                  </div>

                  <div className="space-y-3">
                    {founderPortfolio.experience.map((exp) => (
                      <div
                        key={exp.role + exp.period}
                        className="rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA]/75 p-4 sm:p-5"
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                          <h3 className="font-display text-base font-bold text-[#081B33]">
                            {exp.role}
                          </h3>
                          <span className="text-xs font-semibold text-[#005CB9]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-[#354860]">
                          {exp.organization} · {exp.location}
                        </p>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#526277]">
                          {exp.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Academic Credentials */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#081B33]">
                    <GraduationCap
                      className="h-4 w-4 text-[#005CB9]"
                      aria-hidden="true"
                    />
                    <span>Academic Credentials</span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {founderPortfolio.education.map((edu) => (
                      <div
                        key={edu.degree}
                        className="rounded-2xl border border-[#DCE4EE] bg-white p-4"
                      >
                        <p className="text-[11px] font-semibold text-[#005CB9]">
                          Class of {edu.year}
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-[#081B33]">
                          {edu.degree}
                        </p>
                        <p className="mt-1 text-xs text-[#526277]">
                          {edu.institution}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <Button asChild variant="default">
                    <Link to="/projects">
                      <span>Explore Projects</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="glass">
                    <Link to="/company">About TRM Sourcing</Link>
                  </Button>
                </div>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 5. Featured Work & Recent Projects (3-Column Grid) */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-7 sm:px-10 sm:py-10 space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#DCE4EE] pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                    Featured Work
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                    Ventures, Catalogs &amp; Research Projects
                  </h2>
                </div>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005CB9] hover:text-[#081B33] transition-colors"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {founderPortfolio.featuredWork.map((work) => (
                  <Spatial3DCard key={work.id} className="h-full">
                    <Card className="h-full overflow-hidden bg-[#F4F7FA]/75 flex flex-col justify-between hover:border-[#005CB9]/35 transition-colors">
                      <div>
                        <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#DCE4EE] bg-white">
                          <img
                            src={work.image}
                            alt={work.alt}
                            className={`h-full w-full object-cover ${work.objectPosition ?? "object-center"}`}
                          />
                        </div>
                        <div className="p-5 sm:p-6">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#005CB9]">
                            <span>{work.tag}</span>
                            <span className="text-[#526277]">{work.date}</span>
                          </div>
                          <h3 className="mt-2 font-display text-lg font-bold text-[#081B33]">
                            {work.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                            {work.summary}
                          </p>
                        </div>
                      </div>
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                        <Link
                          to={work.path}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-[#081B33] hover:text-[#005CB9] transition-colors"
                        >
                          <span>{work.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </Card>
                  </Spatial3DCard>
                ))}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 6. Personal Photography & Visual Story Strip */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-7 sm:px-10 sm:py-10 space-y-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-[#DCE4EE] pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                    Visual Moments &amp; Field Log
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                    Life, Academic Milestones &amp; Lens
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter founder photos"
                  className="flex flex-wrap gap-2"
                >
                  {photoCategories.map((cat) => {
                    const selected = photoFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setPhotoFilter(cat)}
                        className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                          selected
                            ? "bg-[#081B33] text-white border-[#081B33]"
                            : "bg-white text-[#526277] border-[#DCE4EE] hover:text-[#081B33]"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {visiblePhotos.map((photo) => (
                  <Spatial3DCard key={photo.id} className="h-full">
                    <button
                      type="button"
                      onClick={() => setSelectedPhoto(photo)}
                      className="group w-full h-full text-left rounded-2xl overflow-hidden border border-[#DCE4EE] bg-white hover:border-[#005CB9]/45 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9] flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F7FA]">
                        <img
                          src={photo.image}
                          alt={photo.alt}
                          className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${photo.objectPosition ?? "object-center"}`}
                        />
                      </div>
                      <div className="p-3.5 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#005CB9]">
                          {photo.category}
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-[#081B33]">
                          {photo.title}
                        </p>
                        <p className="mt-1 text-xs text-[#526277] line-clamp-2">
                          {photo.caption}
                        </p>
                      </div>
                    </button>
                  </Spatial3DCard>
                ))}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 7. Direct Connect & Business Contact Banner */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-12">
        <FadeUp>
          <div className="rounded-3xl trm-3d-dark-panel text-white px-5 py-8 sm:px-12 sm:py-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#60A5FA]">
                  Direct Connect
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                  Connect Directly in Dhaka
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#C7D3E3] max-w-2xl">
                  For apparel trim inquiries, export commercial coordination, or
                  collaborations on Trade GoalsBD and sustainability projects,
                  reach Rakib Hossain directly via business email or WhatsApp.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#C7D3E3]">
                  <span className="inline-flex items-center gap-2">
                    <MapPin
                      className="h-4 w-4 text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.contact.address}</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button asChild variant="accent" size="lg">
                    <a href={`mailto:${founderPortfolio.businessEmail}`}>
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{founderPortfolio.businessEmail}</span>
                    </a>
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    onClick={handleCopyShortBio}
                    className="bg-white text-[#081B33] hover:bg-[#F4F7FA] cursor-pointer"
                  >
                    <Copy className="h-4 w-4 text-[#005CB9]" aria-hidden="true" />
                    <span>{copiedBio ? "Bio Copied!" : "Copy Short Bio"}</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {siteConfig.contact.whatsappEnabled && (
                    <Button
                      asChild
                      size="default"
                      className="bg-white/10 text-white border border-white/25 hover:bg-white/20"
                    >
                      <a
                        href={siteConfig.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </Button>
                  )}
                  <Button
                    asChild
                    size="default"
                    className="bg-white/10 text-white border border-white/25 hover:bg-white/20"
                  >
                    <a
                      href={founderPortfolio.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn Profile</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* Photo Lightbox Dialog */}
      <DialogPrimitive.Root
        open={Boolean(selectedPhoto)}
        onOpenChange={(open: boolean) => {
          if (!open) setSelectedPhoto(null);
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#081B33]/65 transition-opacity" />
          <DialogPrimitive.Content className="fixed inset-x-3 bottom-3 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 w-auto sm:w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#DCE4EE] border-b-[4px] border-b-[#C8D5E6] shadow-2xl focus:outline-none">
            {selectedPhoto && (
              <div className="p-5 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#005CB9]">
                      {selectedPhoto.category}
                    </p>
                    <DialogPrimitive.Title className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#081B33]">
                      {selectedPhoto.title}
                    </DialogPrimitive.Title>
                  </div>
                  <DialogPrimitive.Close
                    aria-label="Close photo preview"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE4EE] bg-[#F4F7FA] text-[#081B33] hover:bg-[#081B33] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </DialogPrimitive.Close>
                </div>

                <div className="mt-4 max-h-[60vh] w-full overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#081B33] flex items-center justify-center">
                  <img
                    src={selectedPhoto.image}
                    alt={selectedPhoto.alt}
                    className="max-h-[60vh] w-full object-contain"
                  />
                </div>

                <DialogPrimitive.Description className="mt-4 text-sm text-[#526277]">
                  {selectedPhoto.caption}
                </DialogPrimitive.Description>
              </div>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}
