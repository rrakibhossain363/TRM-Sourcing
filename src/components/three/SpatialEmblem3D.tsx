/**
 * Isometric CSS 3D Sculptural Emblem used inside interior PageHero headers
 * to unify all multi-page headers in the spatial 3D aesthetic without spawning
 * redundant WebGL contexts on every page navigation.
 */
export function SpatialEmblem3D({ label = "TRM · 3D" }: { label?: string }) {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex flex-col items-center justify-center shrink-0 pr-2 select-none"
    >
      <div className="relative h-28 w-28 flex items-center justify-center">
        {/* Soft 3D pedestal shadow */}
        <div className="absolute bottom-1 h-4 w-20 rounded-full bg-[#141416]/15 blur-xs" />

        {/* Isometric Stacked Trim Blocks */}
        <div
          className="relative h-20 w-20"
          style={{
            transform: "perspective(600px) rotateX(56deg) rotateZ(-40deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Base Charcoal Slate */}
          <div
            className="absolute inset-0 rounded-xl bg-[#181A22] border border-white/15 shadow-[8px_8px_0_#0D0E12]"
            style={{ transform: "translateZ(0px)" }}
          />
          {/* Mid Brushed Brass Layer */}
          <div
            className="absolute inset-2 rounded-lg bg-gradient-to-br from-[#E4B866] to-[#B78432] border border-[#FFF2CE]/40 shadow-[5px_5px_0_#7A5519]"
            style={{ transform: "translateZ(14px)" }}
          />
          {/* Top Woven Vermilion Accent Core */}
          <div
            className="absolute inset-4 rounded-md bg-gradient-to-br from-[#FF653B] to-[#C93711] border border-white/30 shadow-[4px_4px_0_#8F2206]"
            style={{ transform: "translateZ(26px)" }}
          />
        </div>
      </div>
      <span className="mt-1 font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#5A5A62]">
        {label}
      </span>
    </div>
  );
}
