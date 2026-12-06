import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Recycle, ShieldCheck } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const sustainabilityPillars = [
  {
    icon: Leaf,
    title: "Lower-Impact Trim Alternatives",
    description:
      "Sourcing recycled kraft hang tags, natural wood or corozo fasteners, biodegradable poly bags, and cotton-based labels upon buyer specification.",
  },
  {
    icon: Recycle,
    title: "Packaging Reduction",
    description:
      "Working with mills and factories in Dhaka to consolidate trim shipments and reduce unnecessary single-use transit wrapping.",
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
        description="Your Sustainable Sourcing Partner in Apparel & Accessories — prioritizing durable trims, biodegradable packaging options, and honest material communication."
        breadcrumbLabel="Sustainability"
        actions={
          <>
            <Button asChild variant="accent" size="lg">
              <Link to="/projects/black-soldier-fly">
                <span>Explore Circular Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg">
              <Link to="/products?category=packaging-tapes">
                View Eco Packaging Options
              </Link>
            </Button>
          </>
        }
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-8">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {sustainabilityPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Spatial3DCard key={pillar.title} className="h-full">
                    <Card className="h-full p-6 bg-[#F4F7FA]/75 hover:border-[#005CB9]/35 transition-colors">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF4FC] text-[#005CB9] border border-[#005CB9]/20 shadow-[0_3px_0_rgba(0,92,185,0.16)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h2 className="mt-4 font-display text-lg font-bold text-[#081B33]">
                        {pillar.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                        {pillar.description}
                      </p>
                    </Card>
                  </Spatial3DCard>
                );
              })}
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                  Material Focus
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                  Natural Fasteners, Organic Cords &amp; Kraft Branding
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#526277]">
                  Clients looking to transition away from conventional plastics
                  can request wooden and corozo buttons, unbleached cotton twill
                  tapes, recycled kraft hang tags, and frosted biodegradable
                  garment polybags across activewear, knitwear, and outerwear
                  programs.
                </p>
                <div className="pt-1 flex flex-wrap gap-3">
                  <Button asChild variant="default" size="default">
                    <Link to="/gallery">
                      <span>View Studio Gallery</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="glass" size="default">
                    <Link to="/contact">Request Eco Trim Samples</Link>
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-6">
                <Spatial3DCard depth="medium">
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA]">
                    <img
                      src={siteConfig.sustainableHeroImage}
                      alt="Organic cotton roll, wooden four-hole buttons, kraft hang tags, and brass-tipped cotton drawcord"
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
    </>
  );
}
