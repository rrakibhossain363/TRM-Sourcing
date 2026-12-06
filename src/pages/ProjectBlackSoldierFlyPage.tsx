import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function ProjectBlackSoldierFlyPage() {
  return (
    <>
      <SeoHead path="/projects/black-soldier-fly" />
      <PageHero
        kicker="Project · Circular Bio-Conversion"
        titlePrefix="Black Soldier Fly"
        titleAccent="Initiative"
        description="An exploratory sustainability project centered on organic waste bioconversion using Black Soldier Fly (Hermetia illucens) larvae to recover protein and organic soil amendments."
        breadcrumbLabel="Black Soldier Fly"
        actions={
          <>
            <Button asChild variant="glass" size="default">
              <Link to="/projects">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Projects</span>
              </Link>
            </Button>
            <Button asChild variant="accent" size="default">
              <Link to="/contact">
                <span>Inquire About Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </>
        }
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <Spatial3DCard className="h-full">
                <Card className="h-full p-6 bg-[#F4F7FA]/75 hover:border-[#005CB9]/35 transition-colors">
                  <span className="font-display text-xs font-bold text-[#005CB9] tabular-nums">
                    01
                  </span>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#081B33]">
                    Organic Stream Diversion
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                    Diverting clean pre-consumer organic byproducts away from open
                    disposal into controlled bioconversion trays.
                  </p>
                </Card>
              </Spatial3DCard>
              <Spatial3DCard className="h-full">
                <Card className="h-full p-6 bg-[#F4F7FA]/75 hover:border-[#005CB9]/35 transition-colors">
                  <span className="font-display text-xs font-bold text-[#005CB9] tabular-nums">
                    02
                  </span>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#081B33]">
                    Circular Resource Output
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                    Converting organic biomass into alternative feed protein and
                    nutrient-rich frass for local agricultural use.
                  </p>
                </Card>
              </Spatial3DCard>
              <Spatial3DCard className="h-full">
                <Card className="h-full p-6 bg-[#F4F7FA]/75 hover:border-[#005CB9]/35 transition-colors">
                  <span className="font-display text-xs font-bold text-[#005CB9] tabular-nums">
                    03
                  </span>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#081B33]">
                    Bangladesh Context
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                    Designed around practical, modular operations suited to
                    Bangladesh's climate and agricultural supply chains.
                  </p>
                </Card>
              </Spatial3DCard>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
