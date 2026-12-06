import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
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
        description="Alongside core apparel and garment accessories sourcing, TRM Sourcing supports focused initiatives in circular bio-conversion and AI-assisted retail fintech research."
        breadcrumbLabel="Projects"
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {siteConfig.projects.map((project) => (
                <Spatial3DCard key={project.slug} depth="medium" className="h-full">
                  <Card className="h-full p-6 sm:p-8 bg-[#F4F7FA]/75 flex flex-col justify-between hover:border-[#005CB9]/35 transition-colors">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                        {project.category}
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-bold text-[#081B33]">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#526277]">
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
                </Spatial3DCard>
              ))}
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
