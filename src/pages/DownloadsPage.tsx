import { Link } from "react-router-dom";
import { Download, FileText, Mail } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

const downloadableResources = [
  {
    title: "Trade GoalsBD Project Report",
    format: "PDF · 66 Pages",
    description:
      "Full BBA Finance project report by Rakib Hossain on developing an AI-powered retail stock trading system using machine learning and sentiment analysis.",
    directUrl: "/assets/aistudio/Trade_GoalsBD_c6ae00cb.pdf",
    downloadName: "Trade_GoalsBD_Report.pdf",
  },
  {
    title: "TRM Sourcing Company Profile",
    format: "On Request · PDF",
    description:
      "Overview of Dhaka operations, sourcing categories, and direct contact details for merchandising teams.",
  },
  {
    title: "Garment Accessories BOM Checklist",
    format: "On Request · Specification Sheet",
    description:
      "Structured worksheet covering label dimensions, Pantone codes, fastener finishes, and packing quantities.",
  },
  {
    title: "Sample & Lead-Time Request Template",
    format: "On Request · Inquiry Form",
    description:
      "Standard format for submitting proto sample requests and bulk production target dates.",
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
        description="Access available project reports directly or request our company profile, trim specification checklists, and inquiry templates from our Dhaka team."
        breadcrumbLabel="Downloads"
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl bg-white">
            <div className="p-6 sm:p-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {downloadableResources.map((doc) => (
                <Card
                  key={doc.title}
                  className="p-6 bg-[#F8F8F6]/70 border-[#E4E4E0] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EE] text-[#C93B14] border border-[#F04E23]/15 shrink-0">
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium text-[#5A5A62]">
                        {doc.format}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-lg font-bold text-[#141416]">
                      {doc.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A5A62]">
                      {doc.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    {doc.directUrl ? (
                      <Button asChild variant="accent" size="sm" className="w-full">
                        <a
                          href={doc.directUrl}
                          download={doc.downloadName}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Download PDF</span>
                        </a>
                      </Button>
                    ) : (
                      <Button asChild variant="glass" size="sm" className="w-full">
                        <Link
                          to="/contact"
                          state={{ requestedDocument: doc.title }}
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Request Document</span>
                        </Link>
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>
    </>
  );
}
