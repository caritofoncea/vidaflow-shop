"use client";

import { Check, Plus } from "lucide-react";
import { useI18n } from "@/i18n";
import { setQuantity, useOrder } from "@/lib/order";
import { cn } from "@/lib/utils";

export default function AddToOrderButton({ slug, className }: { slug: string; className?: string }) {
  const { t, locale } = useI18n();
  const added = slug in useOrder();

  return (
    <button
      type="button"
      aria-pressed={added}
      onClick={() => setQuantity(slug, added ? 0 : 1)}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 font-medium rounded-full border transition-colors",
        added
          ? "bg-emerald-50 border-emerald-600 text-emerald-800"
          : "bg-white border-emerald-600 text-emerald-700 hover:bg-emerald-50",
        className
      )}
    >
      {added ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
      {added ? (locale === "es" ? "En mi pedido" : "In my order") : t.products.addToCart}
    </button>
  );
}
