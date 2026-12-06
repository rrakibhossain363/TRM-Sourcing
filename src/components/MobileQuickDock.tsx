import { Link, useLocation } from "react-router-dom";
import { MessageCircle, Package, Mail, Send } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { isRouteActive } from "../utils/siteLogic";
import { cn } from "../lib/utils";

/**
 * Compact thumb-zone action dock shown only on mobile viewports (< md).
 * Stays within the 15% mobile aggregate sticky height budget alongside Navbar.
 */
export function MobileQuickDock() {
  const { pathname } = useLocation();
  const productsActive = isRouteActive(pathname, "/products");
  const contactActive = isRouteActive(pathname, "/contact");

  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-[#DCE4EE] bg-white/96 backdrop-blur-md pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-14px_rgba(8,27,51,0.16)]"
    >
      <div className="grid grid-cols-4 h-12">
        <Link
          to="/products"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#005CB9]",
            productsActive ? "text-[#005CB9]" : "text-[#354860]"
          )}
        >
          <Package className="h-4 w-4" aria-hidden="true" />
          <span>Products</span>
        </Link>

        <a
          href={siteConfig.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#354860] hover:text-[#081B33] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#005CB9]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#354860] hover:text-[#081B33] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#005CB9]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Email</span>
        </a>

        <Link
          to="/contact"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#005CB9]",
            contactActive
              ? "bg-[#081B33] text-white"
              : "bg-[#EDF4FC] text-[#004494]"
          )}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Quote</span>
        </Link>
      </div>
    </nav>
  );
}
