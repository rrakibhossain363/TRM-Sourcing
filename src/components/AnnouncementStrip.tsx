import { siteConfig } from "../data/siteConfig";

export function AnnouncementStrip() {
  return (
    <div
      className="w-full bg-[#141416] text-white border-b border-white/10"
      role="region"
      aria-label="Company announcement"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-2 text-center">
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.08em] text-white/90 truncate">
          {siteConfig.announcementText}
        </p>
      </div>
    </div>
  );
}
