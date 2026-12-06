import { siteConfig } from "../data/siteConfig";
import { getVerifiedStats } from "../utils/siteLogic";
import { cn } from "../lib/utils";

interface VerifiedStatChipsProps {
  className?: string;
}

/**
 * Renders floating rounded stat chips strictly for entries with verified: true.
 * Returns null when no verified stats exist so unproven numbers are never shown.
 */
export function VerifiedStatChips({ className }: VerifiedStatChipsProps) {
  const verifiedStats = getVerifiedStats(siteConfig.stats);

  if (verifiedStats.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-3",
        className
      )}
      aria-label="Verified company metrics"
    >
      {verifiedStats.map((stat) => (
        <div
          key={stat.id}
          className="trm-editorial-card rounded-2xl px-4 py-2.5 text-left"
        >
          <div className="font-display text-lg font-extrabold tracking-tight text-[#141416] tabular-nums">
            {stat.value}
          </div>
          <div className="text-xs font-medium text-[#5A5A62]">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
