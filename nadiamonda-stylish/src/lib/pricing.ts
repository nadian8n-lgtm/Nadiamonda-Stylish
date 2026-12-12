import type { Product } from "./types";

/**
 * Advanced Conditional Pricing Engine with Psychological Rounding.
 *
 * STEP 1: Conditional margin rule
 * - Global brand (is_global_brand === true):
 *     basePrice = (base_wholesale_price * 2) + 120 + deliveryFee
 * - Normal/local:
 *     basePrice = base_wholesale_price + 100 + deliveryFee
 *
 * STEP 2: Psychological charm pricing rounding (endings: 19/29/39/49/59/69/79/89/99)
 * Examples: 212 -> 219, 305 -> 319 (nearest upper charm tier)
 */
export function calculateFinalRetailPrice(
  product: Pick<Product, "base_wholesale_price" | "is_global_brand" | "delivery_fee">
): number {
  const deliveryFee = Number(product.delivery_fee ?? process.env.DEFAULT_DELIVERY_FEE ?? 37);
  const wholesale = Number(product.base_wholesale_price) || 0;

  // STEP 1: CONDITIONAL MARGIN RULE
  let basePrice = 0;
  if (product.is_global_brand === true) {
    // Strategy A: High-End Famous Global Brands (e.g., Chanel Pack Bags + Shoes)
    // Formula targets maximum premium margin placement
    basePrice = wholesale * 2 + 120 + deliveryFee;
  } else {
    // Strategy B: Normal / Local Products (e.g., Pyjama Chamal, Jabador)
    // Formula injects a fixed 100 MAD net profit margin
    basePrice = wholesale + 100 + deliveryFee;
  }

  // STEP 2: PSYCHOLOGICAL CHARM PRICING ROUNDING SEQUENCE
  // Extract the last two digits (tens and units) of the calculated price
  const mainUnits = Math.floor(basePrice / 100) * 100;
  const remainder = Math.round(basePrice % 100);

  // Trusted conversion endings: ...19, ...29, ...39, ...49, ...59, ...69, ...79, ...89, ...99
  if (remainder <= 19) return mainUnits + 19;
  if (remainder <= 29) return mainUnits + 29;
  if (remainder <= 39) return mainUnits + 39;
  if (remainder <= 49) return mainUnits + 49;
  if (remainder <= 59) return mainUnits + 59;
  if (remainder <= 69) return mainUnits + 69;
  if (remainder <= 79) return mainUnits + 79;
  if (remainder <= 89) return mainUnits + 89;
  return mainUnits + 99;
}

export function withComputedPrice<T extends Pick<Product, "base_wholesale_price" | "is_global_brand" | "delivery_fee" | "final_retail_price">>(
  product: T
): T & { final_retail_price: number } {
  return { ...product, final_retail_price: calculateFinalRetailPrice(product) };
}
