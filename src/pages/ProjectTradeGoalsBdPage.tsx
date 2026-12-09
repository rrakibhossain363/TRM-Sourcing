import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  GraduationCap,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { founderPortfolio } from "../data/founderPortfolio";
import { SeoHead } from "../components/SeoHead";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const corePillars = [
  {
    number: "01",
    icon: Smartphone,
    title: "৳100 Entry & Mobile e-KYC",
    description:
      "Designed to lower Bangladesh's traditional ৳1,500–50,000 brokerage minimum down to ৳100 fractional investing with instant NID-based e-KYC onboarding.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "ML & Sentiment Decision Support",
    description:
      "Combines time-series machine learning (LSTM & ensemble models) with financial news and market sentiment into explainable rebalancing alerts—never an opaque black box.",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Guided Investor Education",
    description:
      "Three-layered progressive UX (Basic, Intermediate, Advanced) with Bengali language support, step-by-step tutorials, and learn-before-you-earn modules.",
  },
];

const surveyFindings = [
  {
    metric: "82.8%",
    label: "First-Time Equity Potential",
    detail:
      "Of 58 surveyed Bangladeshi respondents had never invested in the stock market.",
  },
  {
    metric: "62.0%",
    label: "Knowledge Gap Barrier",
    detail:
      "Cited lack of knowledge as a primary reason for avoiding equity investing (50 non-investors).",
  },
  {
    metric: "56.9%",
    label: "Ready at ৳100 Minimum",
    detail:
      "Said they would be more likely to invest if a platform let them start with ৳100.",
  },
  {
    metric: "74.1%",
    label: "Institutional Trust Driver",
    detail:
      "Identified association with well-known financial institutions as key to trusting a new platform.",
  },
];

const comparisonRows = [
  {
    feature: "Onboarding",
    traditional: "Manual, physical branches",
    tradeGoals: "e-KYC, instant mobile registration",
  },
  {
    feature: "Minimum Investment",
    traditional: "৳1,500–50,000",
    tradeGoals: "৳100 (fractional shares)",
  },
  {
    feature: "Interface",
    traditional: "Complex, data-heavy",
    tradeGoals: "Digital, simplified & progressive",
  },
  {
    feature: "Education",
    traditional: "Lacking",
    tradeGoals: "In-app learning with guided modules",
  },
  {
    feature: "Accessibility",
    traditional: "Urban-centric",
    tradeGoals: "Nationwide smartphone access",
  },
];

export function ProjectTradeGoalsBdPage() {
  return (
    <>
      <SeoHead path="/projects/trade-goalsbd" />

      {/* Split Editorial Hero Featuring Bound Thesis Photo */}
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pt-3 sm:pt-5 pb-8">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-hero-surface">
            <div className="px-4 py-6 sm:px-10 sm:py-10">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs text-[#526277]"
              >
                <Link
                  to="/"
                  className="hover:text-[#005CB9] transition-colors"
                >
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link
                  to="/projects"
                  className="hover:text-[#005CB9] transition-colors"
                >
                  Projects
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-[#081B33]">
                  Trade GoalsBD
                </span>
              </nav>

              <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#005CB9]">
                    BBA Finance Capstone · East West University · Dec 2025
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-[#081B33] text-balance">
                    Trade GoalsBD —{" "}
                    <span className="trm-accent-gradient-text">
                      AI-Powered Stock Trading System
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base leading-relaxed text-[#526277] max-w-2xl">
                    Prepared by {siteConfig.proprietor.name} (Major in Finance,
                    Department of Business Administration, East West University,
                    Dhaka), Trade GoalsBD investigates an AI-driven retail
                    investment and financial education platform for Bangladesh
                    combining machine learning, sentiment analysis, and
                    cross-tabulated survey research.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] p-3.5">
                      <p className="font-semibold text-[#005CB9] uppercase tracking-[0.05em]">
                        Academic Submission
                      </p>
                      <p className="mt-1 font-bold text-[#081B33]">
                        Dept. of Business Administration · Dec 10, 2025
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCE4EE] bg-[#F4F7FA] p-3.5">
                      <p className="font-semibold text-[#005CB9] uppercase tracking-[0.05em]">
                        Methodology
                      </p>
                      <p className="mt-1 font-bold text-[#081B33]">
                        58 Respondents · Descriptive Stats &amp; Cross-Tab
                      </p>
                    </div>
                  </div>

                  <div className="pt-1 flex flex-wrap gap-3">
                    <Button asChild variant="glass" size="default">
                      <Link to="/projects">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>All Projects</span>
                      </Link>
                    </Button>
                    <Button asChild variant="accent" size="default">
                      <Link
                        to="/contact"
                        state={{ requestedItem: "Trade GoalsBD Project Discussion" }}
                      >
                        <span>Discuss Project</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="default" size="default">
                      <Link to="/owner">Author Profile</Link>
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <Spatial3DCard depth="medium">
                    <Card className="p-3.5 sm:p-5 bg-[#F4F7FA] space-y-3">
                      <div className="overflow-hidden rounded-2xl border border-[#DCE4EE] bg-white aspect-[3/4]">
                        <img
                          src={founderPortfolio.hero.thesisPortrait}
                          alt="Rakib Hossain seated with the bound East West University Trade GoalsBD project book"
                          className="h-full w-full object-cover object-[50%_20%]"
                        />
                      </div>
                      <div className="rounded-xl bg-white px-4 py-3 border border-[#DCE4EE]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#005CB9]">
                          Submitted To Lecturer Nusrat Jahan Toma
                        </p>
                        <p className="mt-0.5 font-display text-sm font-bold text-[#081B33]">
                          Author: {siteConfig.proprietor.name} · East West
                          University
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

      {/* Core Pillars */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-8">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10">
              <div className="max-w-2xl mb-7">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                  System Concept
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                  Accessibility, Education &amp; Explainable AI
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {corePillars.map((pillar) => {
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

      {/* Primary Survey Insights (Deep Logo Navy 3D Panel) */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-8">
        <FadeUp>
          <div className="rounded-3xl trm-3d-dark-panel text-white px-6 py-10 sm:px-12 sm:py-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#60A5FA]">
                  Empirical Survey · 58 Respondents
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance">
                  Key Research Findings from Bangladesh
                </h2>
                <p className="text-sm leading-relaxed text-[#C7D3E3]">
                  Survey data collected from digitally connected young adults
                  (predominantly ages 18–30) highlights strong smartphone
                  readiness alongside clear knowledge, trust, and minimum-ticket
                  barriers.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {surveyFindings.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/[0.05] border border-white/12 p-5"
                  >
                    <div className="font-display text-3xl font-extrabold text-[#60A5FA] tabular-nums">
                      {item.metric}
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-white">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#C7D3E3]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* Traditional Brokerage vs Trade GoalsBD + Compliance & Architecture */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pt-4 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                  Model Comparison
                </p>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#081B33]">
                  Traditional Brokerage vs. Trade GoalsBD
                </h2>

                {/* Mobile Stacked Comparison Cards */}
                <div className="space-y-3 md:hidden">
                  {comparisonRows.map((row) => (
                    <div
                      key={row.feature}
                      className="rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA]/70 p-4 space-y-2"
                    >
                      <p className="font-display text-sm font-bold text-[#081B33]">
                        {row.feature}
                      </p>
                      <div className="grid grid-cols-1 gap-1.5 text-xs">
                        <p className="text-[#526277]">
                          <span className="font-semibold text-[#081B33]">
                            Traditional:{" "}
                          </span>
                          {row.traditional}
                        </p>
                        <p className="text-[#081B33]">
                          <span className="font-semibold text-[#005CB9]">
                            Trade GoalsBD:{" "}
                          </span>
                          {row.tradeGoals}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#DCE4EE] bg-white">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F4F7FA] text-[#081B33] font-display text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3 font-bold">Feature</th>
                        <th className="px-4 py-3 font-bold">
                          Traditional Brokerage
                        </th>
                        <th className="px-4 py-3 font-bold text-[#005CB9]">
                          Trade GoalsBD
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE4EE]">
                      {comparisonRows.map((row) => (
                        <tr key={row.feature}>
                          <td className="px-4 py-3 font-semibold text-[#081B33]">
                            {row.feature}
                          </td>
                          <td className="px-4 py-3 text-[#526277]">
                            {row.traditional}
                          </td>
                          <td className="px-4 py-3 font-medium text-[#081B33]">
                            {row.tradeGoals}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                  Governance &amp; Stack
                </p>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#081B33]">
                  Regulatory &amp; Technical Blueprint
                </h2>
                <Card className="p-5 bg-[#F4F7FA]/70 border-[#DCE4EE] space-y-3">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="h-5 w-5 text-[#005CB9] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#081B33]">
                        Bangladesh Regulatory Alignment
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#526277]">
                        Mapped against BSEC licensing/TREC partnerships, DSE
                        &amp; CSE T+2 settlement rules, Bangladesh Bank MFS
                        integration (bKash, Nagad, BEFTN/RTGS), and BFIU digital
                        KYC/AML guidelines.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-5 bg-[#F4F7FA]/70 border-[#DCE4EE] space-y-2">
                  <h3 className="font-display text-sm font-bold text-[#081B33]">
                    Proposed Architecture
                  </h3>
                  <p className="text-xs leading-relaxed text-[#526277]">
                    Microservices backend (Node.js + Python analytics pipeline),
                    React Native &amp; PWA mobile-first frontend, PostgreSQL,
                    MongoDB, Redis caching, and TLS 1.3 / AES-256 data
                    protection.
                  </p>
                  <div className="pt-2">
                    <Button asChild variant="glass" size="sm" className="w-full">
                      <Link
                        to="/contact"
                        state={{ requestedItem: "Trade GoalsBD Project Inquiry" }}
                      >
                        <span>Inquire About Trade GoalsBD</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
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
