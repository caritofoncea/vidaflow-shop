"use client";

import { useMemo, useSyncExternalStore } from "react";

// Multi-product order list. A Fuxion PowerLink replaces the previous cart, so
// customers who want several products build a list here and send it by WhatsApp.
const KEY = "vidaflow-order";
const MAX_QTY = 99;
const listeners = new Set<() => void>();

export type Order = Record<string, number>;

export function parseOrder(raw: string | null): Order {
  try {
    const data: unknown = JSON.parse(raw ?? "{}");
    if (!data || typeof data !== "object") return {};
    return Object.fromEntries(
      Object.entries(data).filter(
        ([, q]) => Number.isInteger(q) && q > 0 && q <= MAX_QTY
      )
    );
  } catch {
    return {};
  }
}

export function setQuantity(slug: string, quantity: number) {
  const order = parseOrder(localStorage.getItem(KEY));
  if (quantity > 0) order[slug] = Math.min(quantity, MAX_QTY);
  else delete order[slug];
  localStorage.setItem(KEY, JSON.stringify(order));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useOrder(): Order {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(KEY),
    () => null
  );
  return useMemo(() => parseOrder(raw), [raw]);
}
