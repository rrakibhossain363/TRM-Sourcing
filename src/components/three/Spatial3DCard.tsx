import { useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/utils";

interface Spatial3DCardProps {
  children: ReactNode;
  className?: string;
  depth?: "subtle" | "medium";
}

/**
 * GPU-composited interactive 3D spatial depth wrapper.
 * Adds subtle perspective tilt on desktop pointers (respecting prefers-reduced-motion)
 * and extruded physical bevel elevation across the entire site at zero extra WebGL context cost.
 */
export function Spatial3DCard({
  children,
  className,
  depth = "subtle",
}: Spatial3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; active: boolean }>({
    rx: 0,
    ry: 0,
    active: false,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const maxDeg = depth === "medium" ? 6 : 4;
    setTilt({
      rx: -ny * maxDeg,
      ry: nx * maxDeg,
      active: true,
    });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0, active: false });
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-3px)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)",
        transition: tilt.active
          ? "transform 120ms ease-out"
          : "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </div>
  );
}
