import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { Link } from "react-router-dom";
import type { AccessoryItem } from "../data/accessoriesCatalog";
import { siteConfig } from "../data/siteConfig";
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
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#081B33]/55 transition-opacity" />
        <DialogPrimitive.Content className="fixed inset-x-3 bottom-3 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-50 w-auto sm:w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#DCE4EE] border-b-[4px] border-b-[#C8D5E6] shadow-2xl focus:outline-none">
          {item && (
            <div className="p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#005CB9]">
                    {item.categoryLabel}
                  </p>
                  <DialogPrimitive.Title className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#081B33]">
                    {item.title}
                  </DialogPrimitive.Title>
                </div>
                <DialogPrimitive.Close
                  aria-label="Close accessory details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE4EE] bg-[#F4F7FA] text-[#081B33] hover:bg-[#081B33] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CB9] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </DialogPrimitive.Close>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE4EE] bg-[#F4F7FA]">
                    <AccessoryVisual item={item} />
                  </div>
                </div>

                <div className="sm:col-span-6 space-y-4">
                  <DialogPrimitive.Description className="text-sm leading-relaxed text-[#526277]">
                    {item.description}
                  </DialogPrimitive.Description>

                  <dl className="space-y-3 border-t border-[#DCE4EE] pt-4 text-xs">
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-[#081B33]">
                        Materials &amp; Grades
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#526277]">
                        {item.specs.materials}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-[#081B33]">
                        Customization
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#526277]">
                        {item.specs.customization}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-[#081B33]">
                        Typical Applications
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#526277]">
                        {item.specs.applications}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DCE4EE] flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
                {siteConfig.contact.whatsappEnabled && (
                  <Button asChild variant="glass" size="default">
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#005CB9]"
                        aria-hidden="true"
                      />
                      <span>WhatsApp Inquiry</span>
                    </a>
                  </Button>
                )}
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
