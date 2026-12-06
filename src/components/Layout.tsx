import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { AnnouncementStrip } from "./AnnouncementStrip";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MobileQuickDock } from "./MobileQuickDock";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col overflow-x-clip trm-page-canvas text-[#141416]">
        <ScrollToTop />
        <AnnouncementStrip />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileQuickDock />
      </div>
    </MotionConfig>
  );
}
