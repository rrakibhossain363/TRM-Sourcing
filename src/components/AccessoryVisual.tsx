import { useState } from "react";
import { Package } from "lucide-react";
import type { AccessoryItem } from "../data/accessoriesCatalog";

interface AccessoryVisualProps {
  item: AccessoryItem;
  className?: string;
}

/**
 * Renders the studio photograph for an accessory item with a styled CSS fallback
 * container if the image fails to load.
 */
export function AccessoryVisual({
  item,
  className = "",
}: AccessoryVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.image && !imgFailed) {
    return (
      <img
        src={item.image}
        alt={item.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={item.imageAlt}
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F4F7FA] to-[#E2EAF3] p-4 text-center ${className}`}
    >
      <Package className="h-7 w-7 text-[#526277]" aria-hidden="true" />
      <span className="font-display text-xs font-bold tracking-tight text-[#081B33]">
        {item.title}
      </span>
    </div>
  );
}
