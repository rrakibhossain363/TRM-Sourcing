import { Link, useLocation } from "react-router-dom";
import { MessageCircle, Package, Phone, Send } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { formatTelLink, formatWhatsAppLink, isRouteActive } from "../utils/siteLogic";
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
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-[#E4E4E0] bg-white/96 backdrop-blur-md pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-14px_rgba(20,20,22,0.16)]"
    >
      <div className="grid grid-cols-4 h-12">
        <Link
          to="/products"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F04E23]",
            productsActive ? "text-[#C93B14]" : "text-[#3A3A40]"
          )}
        >
          <Package className="h-4 w-4" aria-hidden="true" />
          <span>Products</span>
        </Link>

        <a
          href={formatWhatsAppLink(siteConfig.contact.phone1)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#3A3A40] hover:text-[#141416] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F04E23]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={formatTelLink(siteConfig.contact.phone1)}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#3A3A40] hover:text-[#141416] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F04E23]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call</span>
        </a>

        <Link
          to="/contact"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F04E23]",
            contactActive
              ? "bg-[#141416] text-white"
              : "bg-[#FFF3EE] text-[#C93B14]"
          )}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Quote</span>
        </Link>
      </div>
    </nav>
  );
}
