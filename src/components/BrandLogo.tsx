import { siteConfig } from "../data/siteConfig";
import { cn } from "../lib/utils";

interface BrandLogoProps {
  /**
   * Defaults to siteConfig.logoImage; pass a custom path or "" for text-only wordmark.
   */
  imageSrc?: string;
  className?: string;
  size?: "sm" | "md";
}

export function BrandLogo({
  imageSrc = siteConfig.logoImage,
  className,
  size = "md",
}: BrandLogoProps) {
  if (imageSrc) {
    return (
      <span className={cn("inline-flex items-center gap-2.5 shrink-0", className)}>
        <span
          className={cn(
            "relative inline-flex items-center justify-center overflow-hidden shrink-0",
            size === "sm" ? "h-6 w-11" : "h-7 w-13"
          )}
        >
          <img
            src={imageSrc}
            alt={`${siteConfig.companyName} logo`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain scale-[1.45] brightness-[1.12] contrast-[1.25] mix-blend-multiply"
          />
        </span>
        <span
          className={cn(
            "font-display font-extrabold tracking-tight text-[#081B33] whitespace-nowrap",
            size === "sm" ? "text-sm" : "text-base sm:text-lg"
          )}
        >
          {siteConfig.wordmark}
        </span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center font-display font-extrabold tracking-tight text-[#081B33] whitespace-nowrap shrink-0",
        size === "sm" ? "text-base" : "text-lg",
        className
      )}
    >
      {siteConfig.wordmark}
    </span>
  );
}
