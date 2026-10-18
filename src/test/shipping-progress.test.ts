import { describe, expect, it } from "vitest";
import { calculateShippingProgress } from "../lib/shipping";
import { shop, shippingOffer } from "../data/store";

describe("DRAUX shipping display", () => {
  it("does not promise shipping cortesia before a commercial policy exists", () => {
    expect(shop.checkoutEnabled).toBe(false);
    expect(shippingOffer.enabled).toBe(false);
    expect(calculateShippingProgress(250, shippingOffer, shop.checkoutEnabled)).toBeNull();
  });
  it("rejects invalid thresholds and disabled checkout", () => {
    expect(calculateShippingProgress(150, { enabled: true, minimumSubtotal: 399 }, false)).toBeNull();
    expect(calculateShippingProgress(150, { enabled: true, minimumSubtotal: null }, true)).toBeNull();
    expect(calculateShippingProgress(150, { enabled: true, minimumSubtotal: 0 }, true)).toBeNull();
  });
  it("calculates an accurate bounded progress once shipping is truly configured", () => {
    const offer = { enabled: true, minimumSubtotal: 399 };
    expect(calculateShippingProgress(299, offer, true)).toEqual({
      remaining: 100,
      percent: 299 / 399 * 100,
    });
    expect(calculateShippingProgress(500, offer, true)).toEqual({ remaining: 0, percent: 100 });
  });
});
