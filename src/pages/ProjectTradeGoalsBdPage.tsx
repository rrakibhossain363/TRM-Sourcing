import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Download,
  GraduationCap,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp, LiftCard } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const REPORT_PDF_PATH = "/assets/aistudio/Trade_GoalsBD_c6ae00cb.pdf";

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
      <PageHero
        kicker="Project Report · East West University · BBA in Finance (Dec 2025)"
        titlePrefix="Trade GoalsBD —"
        titleAccent="AI-Powered Stock Trading System"
        description={`Prepared by ${siteConfig.proprietor.name} (Dept. of Business Administration, East West University), Trade GoalsBD explores an AI-driven retail investment and financial education platform tailored for Bangladesh using machine learning and sentiment analysis.`}
        breadcrumbLabel="Trade GoalsBD"
        actions={
          <>
            <Button asChild variant="glass" size="default">
              <Link to="/projects">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Projects</span>
              </Link>
            </Button>
            <Button asChild variant="accent" size="default">
              <a
                href={REPORT_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>View Full Report (PDF)</span>
              </a>
            </Button>
            <Button asChild variant="default" size="default">
              <Link to="/contact">
                <span>Discuss Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </>
        }
      />

      {/* Core Pillars */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-8">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10">
              <div className="max-w-2xl mb-7">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#C93B14]">
                  System Concept
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141416]">
                  Accessibility, Education &amp; Explainable AI
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {corePillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <LiftCard key={pillar.number}>
                      <Card className="h-full p-6 bg-[#F8F8F6]/70 border-[#E4E4E0]">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EE] text-[#C93B14] border border-[#F04E23]/15">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-display text-xs font-bold text-[#5A5A62] tabular-nums">
                            {pillar.number}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-[#141416]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5A5A62]">
                          {pillar.description}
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

      {/* Primary Survey Insights (Dark Charcoal Panel) */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-8">
        <FadeUp>
          <div className="rounded-3xl bg-[#141416] text-white px-6 py-10 sm:px-12 sm:py-12 shadow-[0_24px_60px_-18px_rgba(20,20,22,0.45)] border border-white/10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#FF7A55]">
                  Empirical Survey · 58 Respondents
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance">
                  Key Research Findings from Bangladesh
                </h2>
                <p className="text-sm leading-relaxed text-[#C4C4CC]">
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
                    <div className="font-display text-3xl font-extrabold text-[#FF7A55] tabular-nums">
                      {item.metric}
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-white">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#C4C4CC]">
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
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#C93B14]">
                  Model Comparison
                </p>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#141416]">
                  Traditional Brokerage vs. Trade GoalsBD
                </h2>

                {/* Mobile Stacked Comparison Cards */}
                <div className="space-y-3 md:hidden">
                  {comparisonRows.map((row) => (
                    <div
                      key={row.feature}
                      className="rounded-2xl border border-[#E4E4E0] bg-[#F8F8F6]/70 p-4 space-y-2"
                    >
                      <p className="font-display text-sm font-bold text-[#141416]">
                        {row.feature}
                      </p>
                      <div className="grid grid-cols-1 gap-1.5 text-xs">
                        <p className="text-[#5A5A62]">
                          <span className="font-semibold text-[#141416]">
                            Traditional:{" "}
                          </span>
                          {row.traditional}
                        </p>
                        <p className="text-[#141416]">
                          <span className="font-semibold text-[#C93B14]">
                            Trade GoalsBD:{" "}
                          </span>
                          {row.tradeGoals}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E4E4E0] bg-white">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F6F6F4] text-[#141416] font-display text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3 font-bold">Feature</th>
                        <th className="px-4 py-3 font-bold">
                          Traditional Brokerage
                        </th>
                        <th className="px-4 py-3 font-bold text-[#C93B14]">
                          Trade GoalsBD
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4E4E0]">
                      {comparisonRows.map((row) => (
                        <tr key={row.feature}>
                          <td className="px-4 py-3 font-semibold text-[#141416]">
                            {row.feature}
                          </td>
                          <td className="px-4 py-3 text-[#5A5A62]">
                            {row.traditional}
                          </td>
                          <td className="px-4 py-3 font-medium text-[#141416]">
                            {row.tradeGoals}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#C93B14]">
                  Governance &amp; Stack
                </p>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#141416]">
                  Regulatory &amp; Technical Blueprint
                </h2>
                <Card className="p-5 bg-[#F8F8F6]/70 border-[#E4E4E0] space-y-3">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="h-5 w-5 text-[#F04E23] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#141416]">
                        Bangladesh Regulatory Alignment
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5A5A62]">
                        Mapped against BSEC licensing/TREC partnerships, DSE
                        &amp; CSE T+2 settlement rules, Bangladesh Bank MFS
                        integration (bKash, Nagad, BEFTN/RTGS), and BFIU digital
                        KYC/AML guidelines.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-5 bg-[#F8F8F6]/70 border-[#E4E4E0] space-y-2">
                  <h3 className="font-display text-sm font-bold text-[#141416]">
                    Proposed Architecture
                  </h3>
                  <p className="text-xs leading-relaxed text-[#5A5A62]">
                    Microservices backend (Node.js + Python analytics pipeline),
                    React Native &amp; PWA mobile-first frontend, PostgreSQL,
                    MongoDB, Redis caching, and TLS 1.3 / AES-256 data
                    protection.
                  </p>
                  <div className="pt-2">
                    <Button asChild variant="glass" size="sm" className="w-full">
                      <a
                        href={REPORT_PDF_PATH}
                        download="Trade_GoalsBD_Report.pdf"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download Full Report (PDF)</span>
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
