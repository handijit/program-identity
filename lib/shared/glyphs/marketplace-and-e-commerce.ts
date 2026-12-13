// The marketplace-and-e-commerce engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- marketplace-and-e-commerce` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const marketplaceAndECommerceGlyphs = {
  "marketplace-storefront-sync": {
    d: "M3 9l1.5-5h15L21 9M3 9a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0M4.5 12v9h15v-9M10 21v-5h4v5",
    cx: 12,
    cy: 12.5,
    w: 18,
    h: 17,
  },
  "online-cart-sync": {
    d: "M5.5 3h13a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5zM3 7h18M6.5 10.5h2l1.5 5h6.5l1.5-4H9M10.5 18h.01M15.5 18h.01",
    cx: 12,
    cy: 12,
    w: 18,
    h: 18,
  },
  "settlement-ledger-check": {
    d: "M7.5 3h9a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-9a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5zM8.5 7h7M8.5 10.5h7M9 15.5l2 2 4-4",
    cx: 12,
    cy: 12,
    w: 14,
    h: 18,
  },
  "bulk-product-upload": {
    d: "M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8M5 11L3 8.5M19 11l2-2.5M12 17V3M8.5 6.5 12 3l3.5 3.5",
    cx: 12,
    cy: 12,
    w: 18,
    h: 18,
  },
  "return-parcel-arrow": {
    d: "M5.5 10h6a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1-2.5 2.5h-6a2.5 2.5 0 0 1-2.5-2.5v-6a2.5 2.5 0 0 1 2.5-2.5zM8.5 10v3.5M10 6.5h6.5a3.5 3.5 0 0 1 0 7H17M12.5 4L10 6.5 12.5 9",
    cx: 11.5,
    cy: 12.5,
    w: 17,
    h: 17,
  },
  "warehouse-rack-parcel": {
    d: "M4 3v18M20 3v18M4 11.5h16M4 20h16M7 6.5h5v5h-5zM12 15h5v5h-5z",
    cx: 12,
    cy: 12,
    w: 16,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
