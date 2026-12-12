export type SupplierId = "affilo_ma" | "pyjama_chamal" | "rosans";

export interface Product {
  id: string;
  title: string;
  description: string;
  base_wholesale_price: number;
  final_retail_price: number;
  images: string[];
  videos: string[];
  is_global_brand: boolean; // Flag to trigger brand pricing strategy
  supplier_id: SupplierId;  // 'affilo_ma' | 'pyjama_chamal' | 'rosans'
  supplier_name: string;
  delivery_fee?: number;    // Default local shipping matrix constraint (37 MAD)
  brand_sector: "queen-stylish" | "king-stylish" | "qs-accessories" | "hightech";
  category?: string;
  variants: ProductVariant[];
}

export interface ProductVariant {
  sku: string;
  color: string;
  size: string;
  stock_quantity: number; // Real-time remaining stock mapping
}

export interface CustomerInfo {
  name: string;
  phone: string;
  city: string;
  address: string;
  quantity: number | string;
}

export interface OrderPayload {
  customer: CustomerInfo;
  product_id: string;
  variant_sku: string;
  supplier_id: SupplierId;
  final_retail_price: number;
}
