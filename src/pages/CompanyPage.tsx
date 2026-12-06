import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function CompanyPage() {
  return (
    <>
      <SeoHead path="/company" />
      <PageHero
        kicker="About TRM Sourcing"
        titlePrefix="Built on"
        titleAccent="Trust. Reliability. Quality."
        description="Based in Dhaka, Bangladesh, TRM Sourcing supports apparel brands and garment manufacturers with dependable trims, accessories, and production coordination."
        breadcrumbLabel="Company"
        actions={
          <>
            <Button asChild variant="accent" size="lg">
              <Link to="/owner">
                <span>Meet the Proprietor</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg">
              <Link to="/projects">View Projects</Link>
            </Button>
          </>
        }
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141416]">
                  Your Sustainable Sourcing Partner in Apparel &amp; Accessories
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#5A5A62]">
                  TRM Sourcing operates from Mohammadpur, Dhaka, serving as a
                  responsive bridge between buyers and garment accessory
                  producers. Our focus is straightforward: accurate sampling,
                  consistent material quality, and on-schedule delivery.
                </p>
                <div className="pt-2 flex items-start gap-2.5 text-sm text-[#141416]">
                  <MapPin
                    className="h-4 w-4 text-[#F04E23] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.address}</span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Card className="p-6 bg-[#F8F8F6] border-[#E4E4E0] flex flex-col items-center justify-center text-center">
                  <div className="w-full max-w-xs overflow-hidden rounded-xl bg-white p-4 border border-[#E4E4E0]">
                    <img
                      src={siteConfig.logoImage}
                      alt="TRM Sourcing monogram mark"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain brightness-[1.12] contrast-[1.25] mix-blend-multiply"
                    />
                  </div>
                  <p className="mt-4 font-display text-sm font-bold text-[#141416]">
                    {siteConfig.wordmark}
                  </p>
                  <p className="text-xs text-[#5A5A62]">{siteConfig.tagline}</p>
                </Card>
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
