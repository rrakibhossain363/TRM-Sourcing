import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  ACCESSORIES_CATALOG,
  ACCESSORY_CATEGORIES,
  type AccessoryCategoryId,
  type AccessoryItem,
} from "../data/accessoriesCatalog";
import {
  filterAccessoriesByCategory,
  resolveAccessoryCategoryParam,
} from "../utils/siteLogic";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { AccessoryVisual } from "../components/AccessoryVisual";
import { AccessoryDetailModal } from "../components/AccessoryDetailModal";
import { Button } from "../components/ui/button";

const ALLOWED_CATEGORY_IDS = ACCESSORY_CATEGORIES.map((c) => c.id);

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedItem, setSelectedItem] = useState<AccessoryItem | null>(null);

  const activeCategory: AccessoryCategoryId = resolveAccessoryCategoryParam(
    searchParams.get("category"),
    ALLOWED_CATEGORY_IDS
  );

  const visibleItems = filterAccessoriesByCategory(
    ACCESSORIES_CATALOG,
    activeCategory
  );

  function handleSelectCategory(categoryId: AccessoryCategoryId) {
    if (categoryId === "all") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: categoryId }, { replace: true });
    }
  }

  return (
    <>
      <SeoHead path="/products" />
      <PageHero
        kicker="Garment Accessories Catalog"
        titlePrefix="Garment Trims &"
        titleAccent="Accessories"
        description="Browse branding labels, woven trims, hardware closures, export packaging, and fashion accessories sourced in Dhaka."
        breadcrumbLabel="Products"
        actions={
          <Button asChild variant="accent" size="lg">
            <Link to="/contact">
              <span>Request Trim Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section
        aria-label="Garment accessories catalog"
        className="mx-auto w-full max-w-7xl px-3 sm:px-6 pb-14 scroll-mt-24"
      >
        {/* Prototype Filter Tabs Bar */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter accessories by category"
            className="flex flex-wrap items-center gap-2"
          >
            {ACCESSORY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(category.id)}
                  className={`min-h-[44px] sm:min-h-[38px] border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23] ${
                    isActive
                      ? "border-[#141416] bg-[#141416] text-white"
                      : "border-[#D6D6D0] bg-white text-[#141416] hover:border-[#141416]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[#5A5A62] tabular-nums shrink-0">
            Showing {visibleItems.length}{" "}
            {visibleItems.length === 1 ? "accessory" : "accessories"}
          </p>
        </div>

        {/* 4-Column Architectural Accessories Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden border border-[#E4E4E0] bg-white transition-all hover:border-[#141416]/35 hover:shadow-[0_12px_28px_-16px_rgba(20,20,22,0.2)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#ECECE8] bg-[#F1F1EE]">
                <AccessoryVisual
                  item={item}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C93B14]">
                  {item.categoryLabel}
                </p>

                <h2 className="mt-1.5 font-display text-[17px] font-bold leading-snug tracking-tight text-[#141416]">
                  {item.title}
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-[#5A5A62] line-clamp-3">
                  {item.description}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="mt-auto pt-4 inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 self-start text-[11px] font-bold uppercase tracking-[0.08em] text-[#141416] hover:text-[#C93B14] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23]"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AccessoryDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </>
  );
}
