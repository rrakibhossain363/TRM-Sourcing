import { Link } from "react-router-dom";
import { FileText, Mail } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const downloadableResources = [
  {
    title: "TRM Sourcing Company Profile",
    format: "On Request · PDF",
    description:
      "Overview of Dhaka merchandising operations, garment accessory categories, and direct contact channels.",
  },
  {
    title: "Garment Accessories BOM Checklist",
    format: "On Request · Specification Sheet",
    description:
      "Structured worksheet covering woven label dimensions, Pantone color codes, fastener finishes, and packing quantities.",
  },
  {
    title: "Sample & Lead-Time Request Template",
    format: "On Request · Email",
    description:
      "Standard inquiry format for submitting proto sample requests, lab dip approvals, and bulk target dates.",
  },
  {
    title: "Trim Shade & Quality Approval Guide",
    format: "On Request · Specification Sheet",
    description:
      "Pre-production strike-off and inline inspection reference designed to keep buyers aligned before dispatch.",
  },
];

export function DownloadsPage() {
  return (
    <>
      <SeoHead path="/downloads" />
      <PageHero
        kicker="Resources"
        titlePrefix="Downloads &"
        titleAccent="Specification Sheets"
        description="Request our company profile, garment trim specification checklists, quality guides, and sample templates directly from our Dhaka merchandising team."
        breadcrumbLabel="Downloads"
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {downloadableResources.map((doc) => (
                <Spatial3DCard key={doc.title} className="h-full">
                  <Card className="h-full p-6 bg-[#F4F7FA]/75 flex flex-col justify-between hover:border-[#005CB9]/35 transition-colors">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF4FC] text-[#005CB9] border border-[#005CB9]/20 shadow-[0_3px_0_rgba(0,92,185,0.16)] shrink-0">
                          <FileText className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-medium text-[#526277]">
                          {doc.format}
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-lg font-bold text-[#081B33]">
                        {doc.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#526277]">
                        {doc.description}
                      </p>
                    </div>
                    <div className="mt-6">
                      <Button asChild variant="glass" size="sm" className="w-full">
                        <Link
                          to="/contact"
                          state={{ requestedDocument: doc.title }}
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Request Document</span>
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
