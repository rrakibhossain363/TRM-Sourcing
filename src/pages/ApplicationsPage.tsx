import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const applicationSectors = [
  {
    number: "01",
    title: "Knitwear & Activewear",
    detail:
      "Soft-hand care labels, woven & jacquard stretch elastics, tipped drawcords, and lightweight zippers tailored for jersey, fleece, and polo lines.",
    categoryPath: "/products?category=trims-webbing",
    categoryCta: "Explore Trims & Webbing",
  },
  {
    number: "02",
    title: "Denim & Casual Bottoms",
    detail:
      "Heavy-duty metal tack buttons, rivets, woven and leather back-pocket patches, brass zippers, and coordinated belts and buckles.",
    categoryPath: "/products?category=hardware-closure",
    categoryCta: "Explore Hardware & Closure",
  },
  {
    number: "03",
    title: "Woven Shirts & Outerwear",
    detail:
      "Damask woven brand labels, corozo and shell buttons, concealed snaps, herringbone neck tapes, and elastic cord hem adjusters.",
    categoryPath: "/products?category=branding-labeling",
    categoryCta: "Explore Branding & Labeling",
  },
  {
    number: "04",
    title: "Retail Presentation & Export Packing",
    detail:
      "Embossed hang tags, custom polybags, biodegradable garment bags, reinforced cartons, and custom printed packing tapes.",
    categoryPath: "/products?category=packaging-tapes",
    categoryCta: "Explore Packaging & Tapes",
  },
];

export function ApplicationsPage() {
  return (
    <>
      <SeoHead path="/applications" />
      <PageHero
        kicker="Garment Applications"
        titlePrefix="Tailored to Every"
        titleAccent="Garment Category"
        description="See how TRM Sourcing aligns trim specifications, durability tolerances, and apparel sourcing workflows across major garment manufacturing lines."
        breadcrumbLabel="Applications"
        actions={
          <Button asChild variant="accent" size="lg">
            <Link to="/contact">
              <span>Discuss Your Program</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {applicationSectors.map((sector) => (
                <Spatial3DCard key={sector.number} className="h-full">
                  <Card className="h-full p-6 bg-[#F4F7FA]/80 flex flex-col justify-between hover:border-[#005CB9]/35 transition-colors">
                    <div>
                      <span className="font-display text-xs font-bold text-[#005CB9] tabular-nums">
                        {sector.number}
                      </span>
                      <h2 className="mt-2 font-display text-xl font-bold text-[#081B33]">
                        {sector.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                        {sector.detail}
                      </p>
                    </div>
                    <Link
                      to={sector.categoryPath}
                      className="mt-5 inline-flex min-h-[40px] sm:min-h-0 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-[#081B33] hover:text-[#005CB9] transition-colors"
                    >
                      <span>{sector.categoryCta}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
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
