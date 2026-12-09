import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  Leaf,
  Layers,
  Mail,
  UserCheck,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { founderPortfolio } from "../data/founderPortfolio";
import { SeoHead } from "../components/SeoHead";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const projectPillars = [
  {
    number: "01",
    icon: BrainCircuit,
    title: "AI & Financial Inclusion",
    description:
      "Designing mobile-first equity investing concepts tailored for first-time Bangladeshi investors using ML sentiment signals and guided Bengali education.",
  },
  {
    number: "02",
    icon: Leaf,
    title: "Circular Bio-Conversion",
    description:
      "Exploring modular Black Soldier Fly systems to convert pre-consumer organic streams into feed protein and nutrient-rich agricultural frass.",
  },
  {
    number: "03",
    icon: Layers,
    title: "Apparel Trims & Export Ops",
    description:
      "Connecting garment manufacturers and international buyers with vetted trims, packaging, and documented export commercial follow-up.",
  },
];

export function ProjectsPage() {
  return (
    <>
      <SeoHead path="/projects" />

      {/* 1. Split Editorial Projects Hero */}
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
                <span className="font-semibold text-[#081B33]">Projects</span>
              </nav>

              <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#005CB9]">
                    Initiatives, Research &amp; Case Studies
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-[#081B33] text-balance">
                    Dedicated{" "}
                    <span className="trm-accent-gradient-text">
                      Projects &amp; Ventures
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base leading-relaxed text-[#526277] max-w-2xl">
                    Alongside core garment accessories sourcing at TRM Sourcing,
                    Founder Rakib Hossain leads applied research in AI-assisted
                    retail fintech (East West University BBA Finance thesis) and
                    circular organic bioconversion tailored to Bangladesh.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <Button asChild variant="accent" size="lg">
                      <Link to="/projects/trade-goalsbd">
                        <span>Explore Trade GoalsBD</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="default" size="lg">
                      <Link to="/owner">
                        <UserCheck className="h-4 w-4" aria-hidden="true" />
                        <span>Owner Profile</span>
                      </Link>
                    </Button>
                    <Button asChild variant="glass" size="lg">
                      <a href={`mailto:${siteConfig.contact.email}`}>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Discuss Collaboration</span>
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <Spatial3DCard depth="medium">
                    <Card className="p-3.5 sm:p-5 bg-[#F4F7FA] space-y-3">
                      <div className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white aspect-[4/5] max-h-[430px] mx-auto">
                        <img
                          src={founderPortfolio.hero.thesisPortrait}
                          alt="Rakib Hossain presenting the bound Trade GoalsBD AI Stock Trading project report at East West University"
                          className="h-full w-full object-cover object-[50%_72%]"
                        />
                      </div>
                      <div className="rounded-xl bg-white px-4 py-3 border border-[#DCE4EE]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#005CB9]">
                          East West University · Dec 2025
                        </p>
                        <p className="mt-0.5 font-display text-sm font-bold text-[#081B33]">
                          Trade GoalsBD — BBA Finance Capstone
                        </p>
                      </div>
                    </Card>
                  </Spatial3DCard>
                </div>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 2. Core Project Pillars (3-Column Grid) */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-6">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-7 sm:px-10 sm:py-10 space-y-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                  Focus Domains
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                  Three Intersecting Tracks of Work
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {projectPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <Spatial3DCard key={pillar.number} className="h-full">
                      <Card className="h-full p-6 bg-[#F4F7FA]/75 hover:border-[#005CB9]/35 transition-colors">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF4FC] text-[#005CB9] border border-[#005CB9]/20 shadow-[0_3px_0_rgba(0,92,185,0.16)]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-display text-xs font-bold text-[#526277] tabular-nums">
                            {pillar.number}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-[#081B33]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                          {pillar.description}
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

      {/* 3. Featured Projects Grid */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-8">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="px-4 py-7 sm:px-10 sm:py-10 space-y-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#DCE4EE] pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                    Portfolio Directory
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                    Featured Ventures &amp; Studies
                  </h2>
                </div>
                <Link
                  to="/owner"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005CB9] hover:text-[#081B33] transition-colors"
                >
                  <span>Read Founder Bio</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {founderPortfolio.featuredWork.map((work) => (
                  <Spatial3DCard key={work.id} depth="medium" className="h-full">
                    <Card className="h-full overflow-hidden bg-[#F4F7FA]/75 flex flex-col justify-between hover:border-[#005CB9]/35 transition-colors">
                      <div>
                        <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#DCE4EE] bg-white">
                          <img
                            src={work.image}
                            alt={work.alt}
                            className={`h-full w-full object-cover ${work.objectPosition ?? "object-center"}`}
                          />
                        </div>
                        <div className="p-6">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#005CB9]">
                            <span>{work.tag}</span>
                            <span className="text-[#526277]">{work.date}</span>
                          </div>
                          <h3 className="mt-2 font-display text-xl font-bold text-[#081B33]">
                            {work.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                            {work.summary}
                          </p>
                        </div>
                      </div>
                      <div className="px-6 pb-6">
                        <Button asChild variant="default" className="w-full">
                          <Link to={work.path}>
                            <span>{work.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </Button>
                      </div>
                    </Card>
                  </Spatial3DCard>
                ))}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* 4. Direct Collaboration Banner */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-12">
        <FadeUp>
          <div className="rounded-3xl trm-3d-dark-panel text-white px-5 py-8 sm:px-12 sm:py-12">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8 space-y-2">
                <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#60A5FA]">
                  Collaborate &amp; Connect
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Interested in Trade GoalsBD, Sustainability or Apparel Trims?
                </h2>
                <p className="text-sm sm:text-base text-[#C7D3E3] max-w-2xl">
                  Connect directly with Founder Rakib Hossain in Dhaka for
                  project discussions, sourcing inquiries, or academic and
                  commercial partnerships.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <Button asChild variant="accent" size="lg">
                  <Link to="/contact">
                    <span>Contact Page</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="bg-white/10 text-white border border-white/25 hover:bg-white/20"
                >
                  <a href={`mailto:${siteConfig.contact.email}`}>
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Direct</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>
    </>
  );
}
