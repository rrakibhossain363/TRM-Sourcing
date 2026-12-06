import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const applicationSectors = [
  {
    number: "01",
    title: "Knitwear & Activewear",
    detail:
      "Soft-hand heat-transfer care labels, stretch elastics, tipped drawcords, and lightweight zippers tailored for jersey, fleece, and polo lines.",
  },
  {
    number: "02",
    title: "Denim & Casual Bottoms",
    detail:
      "Heavy-duty metal tack buttons, rivets, woven back-pocket patches, brass zippers, and reinforced pocket bag fabrics.",
  },
  {
    number: "03",
    title: "Woven Shirts & Outerwear",
    detail:
      "Interlinings, collar stays, shell buttons, concealed snaps, and weather-resistant trim hardware.",
  },
  {
    number: "04",
    title: "Retail Presentation & Export Packing",
    detail:
      "Brand-consistent hang tags, barcode stickers, tissue inserts, and moisture-safe export packaging.",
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
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {applicationSectors.map((sector) => (
                <Card
                  key={sector.number}
                  className="p-6 bg-[#F8F8F6]/70 border-[#E4E4E0] hover:border-[#141416]/25 transition-colors"
                >
                  <span className="font-display text-xs font-bold text-[#C93B14] tabular-nums">
                    {sector.number}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#141416]">
                    {sector.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5A62]">
                    {sector.detail}
                  </p>
                </Card>
              ))}
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
