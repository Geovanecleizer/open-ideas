import type { ShippingOffer } from "../data/store";

export type ShippingProgress = {
  remaining: number;
  percent: number;
};

// Retorna null até que a loja tenha checkout e uma oferta logística real.
export function calculateShippingProgress(
  subtotal: number,
  offer: ShippingOffer,
  checkoutEnabled: boolean,
): ShippingProgress | null {
  const limit = offer.minimumSubtotal;
  if (
    !checkoutEnabled ||
    !offer.enabled ||
    limit === null ||
    !Number.isFinite(limit) ||
    limit <= 0 ||
    !Number.isFinite(subtotal)
  ) return null;
  const safeTotal = Math.max(0, subtotal);
  return {
    remaining: Math.max(0, Math.round((limit - safeTotal) * 100) / 100),
    percent: Math.min(100, Math.max(0, (safeTotal / limit) * 100)),
  };
}
