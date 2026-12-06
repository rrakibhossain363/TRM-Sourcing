import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp, LiftCard } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function ProjectsPage() {
  return (
    <>
      <SeoHead path="/projects" />
      <PageHero
        kicker="Company Initiatives"
        titlePrefix="Dedicated"
        titleAccent="Projects & Ventures"
        description="Alongside core apparel and garment accessories sourcing, TRM Sourcing supports focused initiatives in circular bio-conversion and trade coordination."
        breadcrumbLabel="Projects"
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {siteConfig.projects.map((project) => (
                <LiftCard key={project.slug}>
                  <Card className="h-full p-6 sm:p-8 bg-[#F8F8F6]/70 border-[#E4E4E0] flex flex-col justify-between hover:border-[#141416]/25 transition-colors">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.06em] text-[#C93B14]">
                        {project.category}
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-bold text-[#141416]">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#5A5A62]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-6">
                      <Button asChild variant="default">
                        <Link to={project.path}>
                          <span>View Project</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </Card>
                </LiftCard>
              ))}
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
