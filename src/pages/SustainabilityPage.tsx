import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Recycle, ShieldCheck } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const sustainabilityPillars = [
  {
    icon: Leaf,
    title: "Lower-Impact Trim Alternatives",
    description:
      "Sourcing recycled paper hang tags, natural wood or corozo fasteners, and cotton-based labels upon buyer specification.",
  },
  {
    icon: Recycle,
    title: "Packaging Reduction",
    description:
      "Working with mills and factories to consolidate trim shipments and reduce unnecessary single-use transit wrapping.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Material Documentation",
    description:
      "Supplying clear composition disclosures and mill specifications without unverified claims.",
  },
];

export function SustainabilityPage() {
  return (
    <>
      <SeoHead path="/sustainability" />
      <PageHero
        kicker="Responsible Sourcing"
        titlePrefix="Practical"
        titleAccent="Sustainability"
        description="Your Sustainable Sourcing Partner in Apparel & Accessories — prioritizing durable trims, cleaner packaging options, and honest material communication."
        breadcrumbLabel="Sustainability"
        actions={
          <Button asChild variant="accent" size="lg">
            <Link to="/projects/black-soldier-fly">
              <span>Explore Circular Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {sustainabilityPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Card
                    key={pillar.title}
                    className="p-6 bg-[#F8F8F6]/70 border-[#E4E4E0]"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EE] text-[#C93B14] border border-[#F04E23]/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 font-display text-lg font-bold text-[#141416]">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A5A62]">
                      {pillar.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
