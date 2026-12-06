import { useState } from "react";
import { Link } from "react-router-dom";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { SeoHead } from "../components/SeoHead";
import { PageHero } from "../components/PageHero";
import { CrosshairFrame } from "../components/CrosshairFrame";
import { FadeUp } from "../components/MotionPrimitives";
import { Spatial3DCard } from "../components/three/Spatial3DCard";
import { Button } from "../components/ui/button";

const GALLERY_CATEGORIES = [
  "All",
  "Studio & QC",
  "Branding & Labels",
  "Trims & Hardware",
  "Packaging & Eco",
] as const;

type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];
type GalleryItem = (typeof siteConfig.galleryItems)[number];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const visiblePhotos =
    activeCategory === "All"
      ? siteConfig.galleryItems
      : siteConfig.galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <SeoHead path="/gallery" />
      <PageHero
        kicker="Visual Showcase"
        titlePrefix="Trims, Inspection &"
        titleAccent="Packaging Gallery"
        description="Explore studio photography of woven labels, embossed hang tags, metal closures, elastic webbings, export packaging, and quality inspection from TRM Sourcing."
        breadcrumbLabel="Gallery"
        actions={
          <Button asChild variant="accent" size="lg">
            <Link to="/contact">
              <span>Request Physical Samples</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 pb-12">
        <FadeUp>
          <CrosshairFrame className="rounded-3xl trm-editorial-card">
            <div className="p-5 sm:p-10">
              {/* Interactive Gallery Category Filter Bar */}
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div
                  role="tablist"
                  aria-label="Filter gallery photos by category"
                  className="flex flex-wrap items-center gap-2"
                >
                  {GALLERY_CATEGORIES.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(category)}
                        className={`min-h-[42px] sm:min-h-[38px] border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9] ${
                          isActive
                            ? "border-[#081B33] border-b-[3px] border-b-[#040E1C] bg-[#081B33] text-white"
                            : "border-[#D4DFEC] border-b-[2px] border-b-[#C2D1E3] bg-white text-[#081B33] hover:border-[#005CB9]"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs font-medium text-[#526277] tabular-nums shrink-0">
                  Showing {visiblePhotos.length}{" "}
                  {visiblePhotos.length === 1 ? "photo" : "photos"}
                </p>
              </div>

              {/* 12-Photo Studio Showcase Grid */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visiblePhotos.map((item, idx) => (
                  <Spatial3DCard key={item.id} depth="medium">
                    <figure className="group overflow-hidden rounded-2xl bg-white border border-[#DCE4EE] border-b-[3px] border-b-[#C8D5E6] shadow-[0_14px_30px_-18px_rgba(8,27,51,0.14)] hover:border-[#005CB9]/40 transition-colors">
                      <button
                        type="button"
                        onClick={() => setSelectedPhoto(item)}
                        aria-label={`Inspect ${item.title}`}
                        className="block w-full aspect-[4/3] overflow-hidden bg-[#F4F7FA] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9]"
                      >
                        <img
                          src={item.image}
                          alt={item.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>
                      <figcaption className="p-4 border-t border-[#DCE4EE]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#005CB9]">
                            {item.category}
                          </span>
                          <span className="font-display text-xs font-bold text-[#526277] tabular-nums">
                            {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                          </span>
                        </div>
                        <h2 className="mt-1 font-display text-base font-bold text-[#081B33]">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-xs text-[#526277] line-clamp-2">
                          {item.caption}
                        </p>
                      </figcaption>
                    </figure>
                  </Spatial3DCard>
                ))}
              </div>
            </div>
          </CrosshairFrame>
        </FadeUp>
      </section>

      {/* Photo Lightbox Modal */}
      <DialogPrimitive.Root
        open={Boolean(selectedPhoto)}
        onOpenChange={(open) => {
          if (!open) setSelectedPhoto(null);
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#081B33]/65 transition-opacity" />
          <DialogPrimitive.Content className="fixed inset-x-3 bottom-3 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 w-auto sm:w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#DCE4EE] border-b-[4px] border-b-[#C8D5E6] shadow-2xl focus:outline-none">
            {selectedPhoto && (
              <div className="p-5 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#005CB9]">
                      {selectedPhoto.category}
                    </p>
                    <DialogPrimitive.Title className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#081B33]">
                      {selectedPhoto.title}
                    </DialogPrimitive.Title>
                  </div>
                  <DialogPrimitive.Close
                    aria-label="Close photo preview"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE4EE] bg-[#F4F7FA] text-[#081B33] hover:bg-[#081B33] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </DialogPrimitive.Close>
                </div>

                <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA]">
                  <img
                    src={selectedPhoto.image}
                    alt={selectedPhoto.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <DialogPrimitive.Description className="mt-4 text-sm text-[#526277]">
                  {selectedPhoto.caption}
                </DialogPrimitive.Description>

                <div className="mt-5 pt-4 border-t border-[#DCE4EE] flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
                  <Button asChild variant="glass" size="default">
                    <Link to="/products" onClick={() => setSelectedPhoto(null)}>
                      Browse Accessories Catalog
                    </Link>
                  </Button>
                  <Button asChild variant="accent" size="default">
                    <Link
                      to="/contact"
                      state={{
                        requestedItem: selectedPhoto.title,
                        requestedCategory: selectedPhoto.category,
                      }}
                      onClick={() => setSelectedPhoto(null)}
                    >
                      <span>Request Sample / Quote</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}
