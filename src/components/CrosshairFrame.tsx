import type { ReactNode } from "react";
import { cn } from "../lib/utils";

interface CrosshairFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  showCorners?: boolean;
}

function CrosshairMark({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const positionClasses = {
    tl: "-top-[7px] -left-[7px]",
    tr: "-top-[7px] -right-[7px]",
    bl: "-bottom-[7px] -left-[7px]",
    br: "-bottom-[7px] -right-[7px]",
  }[position];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute z-10 flex h-3.5 w-3.5 items-center justify-center text-[#141416]/35 select-none",
        positionClasses
      )}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 1V11M1 6H11"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/**
 * Architectural section frame with thin "+" crosshair corner marks
 * and editorial hairline borders.
 */
export function CrosshairFrame({
  children,
  className,
  innerClassName,
  showCorners = true,
}: CrosshairFrameProps) {
  return (
    <div className={cn("relative border border-[#E4E4E0]", className)}>
      {showCorners && (
        <>
          <CrosshairMark position="tl" />
          <CrosshairMark position="tr" />
          <CrosshairMark position="bl" />
          <CrosshairMark position="br" />
        </>
      )}
      <div className={innerClassName}>{children}</div>
    </div>
  );
}
