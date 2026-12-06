import { Link } from "react-router-dom";
import { ArrowRight, Tag, Scissors, Package, Layers } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp, LiftCard } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const productCategories = [
  {
    number: "01",
    title: "Woven, Printed & Heat-Transfer Labels",
    description:
      "Main brand labels, size tabs, satin and cotton care labels, and tagless heat-transfer applications matched to Pantone references.",
    icon: Tag,
  },
  {
    number: "02",
    title: "Hang Tags, Price Tickets & Packaging",
    description:
      "Kraft, coated, and embossed paper hang tags, string locks, barcode stickers, polybags, and export carton markings.",
    icon: Package,
  },
  {
    number: "03",
    title: "Buttons, Zippers & Metal Hardware",
    description:
      "Snap fasteners, metal eyelets, rivets, corozo/polyester buttons, and nylon, vislon, or metal zippers for knit and woven garments.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Elastics, Drawcords & Sewing Threads",
    description:
      "Woven and knitted elastic waistbands, cotton and polyester tipped drawcords, twill tapes, and color-matched sewing threads.",
    icon: Scissors,
  },
];

export function ProductsPage() {
  return (
    <>
      <SeoHead path="/products" />
      <PageHero
        kicker="Product Portfolio"
        titlePrefix="Garment Trims &"
        titleAccent="Accessories"
        description="A curated overview of garment accessories, trims, and packaging components sourced by TRM Sourcing in Dhaka. Full technical specifications are prepared per buyer BOM."
        breadcrumbLabel="Products"
        actions={
          <Button asChild variant="accent" size="lg">
            <Link to="/contact">
              <span>Request Trim Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {productCategories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <LiftCard key={cat.number}>
                    <Card className="h-full p-6 bg-[#F8F8F6]/70 border-[#E4E4E0] hover:border-[#141416]/25 transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EE] text-[#C93B14] border border-[#F04E23]/15">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-display text-xs font-bold text-[#5A5A62] tabular-nums">
                          {cat.number}
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-xl font-bold text-[#141416]">
                        {cat.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#5A5A62]">
                        {cat.description}
                      </p>
                    </Card>
                  </LiftCard>
                );
              })}
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
