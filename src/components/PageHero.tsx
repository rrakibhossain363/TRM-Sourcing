import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { CrosshairFrame } from "./CrosshairFrame";
import { FadeUp } from "./MotionPrimitives";

interface PageHeroProps {
  kicker: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  breadcrumbLabel: string;
  actions?: ReactNode;
}

export function PageHero({
  kicker,
  titlePrefix,
  titleAccent,
  description,
  breadcrumbLabel,
  actions,
}: PageHeroProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 pt-4 sm:pt-6 pb-6 sm:pb-8">
      <FadeUp>
        <CrosshairFrame className="rounded-3xl trm-hero-surface">
          <div className="px-5 py-8 sm:px-12 sm:py-14 flex items-center justify-between gap-8">
            <div className="min-w-0 flex-1">
              <nav
                aria-label="Breadcrumb"
                className="mb-4 sm:mb-5 flex items-center gap-1.5 text-xs font-medium text-[#526277]"
              >
                <Link
                  to="/"
                  className="inline-flex min-h-[36px] sm:min-h-0 items-center hover:text-[#005CB9] transition-colors"
                >
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                <span className="text-[#081B33] truncate">{breadcrumbLabel}</span>
              </nav>

              <p className="text-xs font-semibold tracking-[0.06em] text-[#005CB9]">
                {kicker}
              </p>

              <h1 className="mt-2.5 sm:mt-3 max-w-3xl font-display text-[28px] sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#081B33] text-balance">
                {titlePrefix}{" "}
                <span className="trm-accent-gradient-text">{titleAccent}</span>
              </h1>

              <p className="mt-3 sm:mt-4 max-w-2xl text-sm sm:text-lg leading-relaxed text-[#526277]">
                {description}
              </p>

              {actions && (
                <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                  {actions}
                </div>
              )}
            </div>
          </div>
        </CrosshairFrame>
      </FadeUp>
    </section>
  );
}
