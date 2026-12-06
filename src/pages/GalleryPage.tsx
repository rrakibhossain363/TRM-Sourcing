import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp, LiftCard } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";

export function GalleryPage() {
  return (
    <>
      <SeoHead path="/gallery" />
      <PageHero
        kicker="Visual Showcase"
        titlePrefix="Trims, Inspection &"
        titleAccent="Packaging Gallery"
        description="A closer look at garment accessories, quality inspection workflows, and brand identity assets from TRM Sourcing."
        breadcrumbLabel="Gallery"
        actions={
          <Button asChild variant="accent" size="lg">
            <Link to="/contact">
              <span>Request Physical Samples</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {siteConfig.heroShowcases.map((item, idx) => (
                <LiftCard key={item.id}>
                  <figure className="overflow-hidden rounded-2xl bg-white border border-[#E4E4E0]">
                    <div className="aspect-[4/3] overflow-hidden bg-[#F1F1EE]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="p-4 border-t border-[#E4E4E0]">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-display text-base font-bold text-[#141416]">
                          {item.title}
                        </h2>
                        <span className="font-display text-xs font-bold text-[#C93B14] tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5A5A62]">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                </LiftCard>
              ))}
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
