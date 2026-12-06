import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, ArrowUpRight, MessageCircle, Mail } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { isRouteActive } from "../utils/siteLogic";
import { cn } from "../lib/utils";
import { BrandLogo } from "./BrandLogo";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

export function Navbar() {
  const { pathname } = useLocation();
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  useEffect(() => {
    setCompanyOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCompanyOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCompanyOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-1.5 sm:top-2.5 z-40 mx-auto w-full max-w-7xl px-3 sm:px-6">
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/96 backdrop-blur-md border border-[#DCE4EE] border-b-[3px] border-b-[#C8D5E6] px-3.5 sm:px-6 py-1.5 sm:py-2.5 shadow-[0_16px_38px_-16px_rgba(8,27,51,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]">
        <Link
          to="/"
          className="rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9]"
          aria-label="TRM Sourcing Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Single-Row Editorial Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-2 xl:gap-4"
        >
          {siteConfig.navigation.map((item) => {
            const childPaths = item.children?.map((c) => c.path);
            const active = isRouteActive(pathname, item.path, childPaths);

            if (item.children && item.children.length > 0) {
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => {
                    if (!companyOpen) {
                      hoverOpenedAtRef.current = Date.now();
                    }
                    setCompanyOpen(true);
                  }}
                  onMouseLeave={() => setCompanyOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={companyOpen}
                    aria-haspopup="menu"
                    onClick={() => {
                      if (Date.now() - hoverOpenedAtRef.current < 400) {
                        setCompanyOpen(true);
                        return;
                      }
                      setCompanyOpen((prev) => !prev);
                    }}
                    className={cn(
                      "group inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9] cursor-pointer",
                      active
                        ? "text-[#005CB9] font-semibold"
                        : "text-[#354860] hover:text-[#081B33]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "transition-opacity duration-150 text-[#005CB9]",
                        active
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-75"
                      )}
                    >
                      {"{"}
                    </span>
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-150",
                        companyOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "transition-opacity duration-150 text-[#005CB9]",
                        active
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-75"
                      )}
                    >
                      {"}"}
                    </span>
                  </button>

                  {companyOpen && (
                    <div
                      role="menu"
                      aria-label="Company pages"
                      className="absolute left-0 top-full pt-2 w-64 z-50"
                    >
                      <div className="rounded-2xl bg-white border border-[#DCE4EE] p-2 shadow-[0_20px_48px_-14px_rgba(8,27,51,0.18)]">
                        {item.children.map((child) => {
                          const childActive = isRouteActive(
                            pathname,
                            child.path
                          );
                          return (
                            <Link
                              key={child.path}
                              to={child.path}
                              role="menuitem"
                              onClick={() => setCompanyOpen(false)}
                              className={cn(
                                "flex flex-col rounded-xl px-3.5 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9]",
                                childActive
                                  ? "bg-[#EDF4FC] text-[#004494]"
                                  : "text-[#081B33] hover:bg-[#F4F7FA]"
                              )}
                            >
                              <span className="text-sm font-semibold">
                                {child.label}
                              </span>
                              <span className="text-xs text-[#526277] line-clamp-1">
                                {child.description}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "group inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9]",
                  active
                    ? "text-[#005CB9] font-semibold"
                    : "text-[#354860] hover:text-[#081B33]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "transition-opacity duration-150 text-[#005CB9]",
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-75"
                  )}
                >
                  {"{"}
                </span>
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "transition-opacity duration-150 text-[#005CB9]",
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-75"
                  )}
                >
                  {"}"}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Primary CTA + Mobile Hamburger Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            asChild
            variant="accent"
            size="sm"
            className="hidden sm:inline-flex h-9 px-4"
          >
            <Link to="/contact">Request Quote</Link>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-[#DCE4EE] bg-[#F4F7FA] text-[#081B33] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9] cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader className="pb-4 border-b border-[#DCE4EE] pr-8">
                <SheetTitle>
                  <BrandLogo size="sm" />
                </SheetTitle>
                <SheetDescription>{siteConfig.tagline}</SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="mt-4 flex flex-col gap-1"
              >
                {siteConfig.navigation.map((item) => {
                  if (item.children && item.children.length > 0) {
                    return (
                      <div key={item.label} className="my-1">
                        <div className="px-3 py-2 text-xs font-semibold tracking-wide text-[#526277]">
                          {item.label}
                        </div>
                        <div className="ml-2 flex flex-col gap-1 pl-3 border-l border-[#DCE4EE]">
                          {item.children.map((child) => {
                            const childActive = isRouteActive(
                              pathname,
                              child.path
                            );
                            return (
                              <Link
                                key={child.path}
                                to={child.path}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                  "flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                                  childActive
                                    ? "bg-[#EDF4FC] text-[#004494]"
                                    : "text-[#081B33] hover:bg-[#F4F7FA]"
                                )}
                              >
                                <span>{child.label}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 opacity-50"
                                  aria-hidden="true"
                                />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }

                  const active = isRouteActive(pathname, item.path);
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-[#EDF4FC] text-[#004494]"
                          : "text-[#081B33] hover:bg-[#F4F7FA]"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto pt-5 border-t border-[#DCE4EE] space-y-2.5">
                <Button
                  asChild
                  variant="accent"
                  size="lg"
                  className="w-full min-h-[44px]"
                >
                  <Link to="/contact" onClick={() => setMobileOpen(false)}>
                    Request Quote
                  </Link>
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    asChild
                    variant="glass"
                    size="sm"
                    className="min-h-[44px]"
                  >
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#005CB9]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="glass"
                    size="sm"
                    className="min-h-[44px]"
                  >
                    <a href={`mailto:${siteConfig.contact.email}`}>
                      <Mail className="h-3.5 w-3.5 text-[#005CB9]" aria-hidden="true" />
                      <span>Email Us</span>
                    </a>
                  </Button>
                </div>
                <p className="pt-1 text-center text-xs text-[#526277]">
                  {siteConfig.contact.email}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
