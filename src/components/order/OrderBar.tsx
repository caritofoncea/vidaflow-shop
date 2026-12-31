"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { useI18n } from "@/i18n";
import { setQuantity, useOrder } from "@/lib/order";
import { formatPrice, getVisibleProducts } from "@/lib/products";

export default function OrderBar() {
  const { locale, country, whatsappLink } = useI18n();
  const order = useOrder();
  const [open, setOpen] = useState(false);
  const es = locale === "es";

  const items = getVisibleProducts(country).filter((p) => order[p.slug]);
  if (items.length === 0) return null;

  const money = (n: number) => `${country === "GT" ? "Q" : "$"}${n.toFixed(2)}`;
  const count = items.reduce((n, p) => n + order[p.slug], 0);
  const subtotal = money(
    items.reduce((n, p) => n + order[p.slug] * ((country === "GT" ? p.priceGT : p.priceUS) ?? 0), 0)
  );
  const place = country === "GT" ? "Guatemala" : es ? "Estados Unidos" : "United States";
  const message = [
    es ? `¡Hola VidaFlow! Quiero este pedido (${place}):` : `Hi VidaFlow! I'd like this order (${place}):`,
    ...items.map((p) => `• ${order[p.slug]} x ${p.name[locale]} (${formatPrice(p, country)})`),
    es ? `Subtotal sin envío: ${subtotal}` : `Subtotal before shipping and tax: ${subtotal}`,
    es ? "¿Me mandan un solo enlace de pago?" : "Can you send me one payment link?",
  ].join("\n");

  return (
    <section
      aria-label={es ? "Mi pedido" : "My order"}
      className="fixed bottom-6 left-4 right-24 sm:left-6 sm:right-auto sm:w-96 z-40 rounded-3xl bg-white border border-stone-200 shadow-xl overflow-hidden"
    >
      {open && (
        <div className="p-4 border-b border-stone-100">
          <ul className="space-y-3 max-h-[45vh] overflow-y-auto">
            {items.map((p) => (
              <li key={p.slug} className="flex items-center gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-stone-900 leading-tight">{p.name[locale]}</p>
                  <p className="text-xs text-stone-500">{formatPrice(p, country)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setQuantity(p.slug, order[p.slug] - 1)}
                  aria-label={es ? `Quitar uno de ${p.name[locale]}` : `Remove one ${p.name[locale]}`}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-5 text-center text-sm font-semibold text-stone-900">{order[p.slug]}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(p.slug, order[p.slug] + 1)}
                  aria-label={es ? `Agregar uno de ${p.name[locale]}` : `Add one ${p.name[locale]}`}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-stone-500 leading-relaxed">
            {es
              ? "Te respondemos por WhatsApp con un solo enlace para pagar todo en la tienda segura de Fuxion."
              : "We'll reply on WhatsApp with one link to pay for everything in Fuxion's secure store."}
          </p>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-full transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            {es ? "Enviar por WhatsApp" : "Send via WhatsApp"}
          </a>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="w-full h-14 flex items-center gap-2 px-4 text-sm font-semibold text-stone-900"
      >
        <ShoppingBag className="w-5 h-5 text-emerald-700" />
        <span>{es ? "Mi pedido" : "My order"} ({count})</span>
        <span className="ml-auto">{subtotal}</span>
        <ChevronDown className={open ? "w-4 h-4" : "w-4 h-4 rotate-180"} />
      </button>
    </section>
  );
}
