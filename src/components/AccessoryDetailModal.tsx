import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { Link } from "react-router-dom";
import type { AccessoryItem } from "../data/accessoriesCatalog";
import { siteConfig } from "../data/siteConfig";
import { formatWhatsAppLink } from "../utils/siteLogic";
import { AccessoryVisual } from "./AccessoryVisual";
import { Button } from "./ui/button";

interface AccessoryDetailModalProps {
  item: AccessoryItem | null;
  onClose: () => void;
}

export function AccessoryDetailModal({
  item,
  onClose,
}: AccessoryDetailModalProps) {
  return (
    <DialogPrimitive.Root
      open={Boolean(item)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#141416]/45 backdrop-blur-xs transition-opacity" />
        <DialogPrimitive.Content className="fixed inset-x-3 bottom-3 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 w-auto sm:w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white border border-[#E4E4E0] shadow-2xl focus:outline-none">
          {item && (
            <div className="p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C93B14]">
                    {item.categoryLabel}
                  </p>
                  <DialogPrimitive.Title className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141416]">
                    {item.title}
                  </DialogPrimitive.Title>
                </div>
                <DialogPrimitive.Close
                  aria-label="Close accessory details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4E4E0] bg-[#F8F8F6] text-[#141416] hover:bg-[#141416] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04E23] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </DialogPrimitive.Close>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#E4E4E0] bg-[#F3F2EE]">
                    <AccessoryVisual item={item} />
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-4">
                  <DialogPrimitive.Description className="text-sm leading-relaxed text-[#5A5A62]">
                    {item.description}
                  </DialogPrimitive.Description>

                  <dl className="space-y-3 border-t border-[#E4E4E0] pt-4 text-xs">
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-[#141416]">
                        Materials &amp; Grades
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#5A5A62]">
                        {item.specs.materials}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-[#141416]">
                        Customization
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#5A5A62]">
                        {item.specs.customization}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-[#141416]">
                        Typical Applications
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#5A5A62]">
                        {item.specs.applications}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E4E4E0] flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
                <Button asChild variant="glass" size="default">
                  <a
                    href={formatWhatsAppLink(siteConfig.contact.phone1)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#C93B14]"
                      aria-hidden="true"
                    />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </Button>
                <Button asChild variant="accent" size="default">
                  <Link
                    to="/contact"
                    state={{
                      requestedItem: item.title,
                      requestedCategory: item.categoryLabel,
                    }}
                    onClick={onClose}
                  >
                    <span>Request Quote for This Item</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
