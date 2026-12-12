import type { Product } from "./types";
import { withComputedPrice } from "./pricing";

const RAW_PRODUCTS: Product[] = [
  {
    id: "qs-001",
    title: "Pyjama Satin Luxe - Queen Stylish",
    description: "Pyjama femme en satin premium, confortable et élégant. Coupe moderne, idéal pour la maison et les occasions spéciales.",
    base_wholesale_price: 120,
    final_retail_price: 0,
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1200&auto=format&fit=crop",
    ],
    videos: [],
    is_global_brand: false,
    supplier_id: "pyjama_chamal",
    supplier_name: "Pyjama Chamal",
    delivery_fee: 37,
    brand_sector: "queen-stylish",
    category: "Pyjamas Femme",
    variants: [
      { sku: "QS-PJ-ROSE-M", color: "Rose", size: "M", stock_quantity: 8 },
      { sku: "QS-PJ-ROSE-L", color: "Rose", size: "L", stock_quantity: 4 },
      { sku: "QS-PJ-NOIR-M", color: "Noir", size: "M", stock_quantity: 2 },
      { sku: "QS-PJ-NOIR-L", color: "Noir", size: "L", stock_quantity: 0 },
    ],
  },
  {
    id: "ks-001",
    title: "Ensemble Homme Casual - King Stylish",
    description: "Ensemble homme moderne, tissu confortable et finition soignée. Style urbain premium pour le quotidien.",
    base_wholesale_price: 180,
    final_retail_price: 0,
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop",
    ],
    videos: [],
    is_global_brand: false,
    supplier_id: "affilo_ma",
    supplier_name: "Affilo.ma",
    delivery_fee: 37,
    brand_sector: "king-stylish",
    category: "Mode Homme",
    variants: [
      { sku: "KS-ENS-BLK-M", color: "Noir", size: "M", stock_quantity: 6 },
      { sku: "KS-ENS-BLK-L", color: "Noir", size: "L", stock_quantity: 10 },
      { sku: "KS-ENS-GRY-XL", color: "Gris", size: "XL", stock_quantity: 3 },
    ],
  },
  {
    id: "qsa-001",
    title: "Pack Luxe Sac + Chaussures - QS Accessories",
    description: "Pack premium sac à main et chaussures assorties, inspiration luxe. Finition élégante pour un look complet.",
    base_wholesale_price: 260,
    final_retail_price: 0,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop",
    ],
    videos: [],
    is_global_brand: true, // Global brand strategy
    supplier_id: "rosans",
    supplier_name: "Rosans (Chouraka)",
    delivery_fee: 37,
    brand_sector: "qs-accessories",
    category: "Sacs & Chaussures",
    variants: [
      { sku: "QSA-PACK-BEIGE-38", color: "Beige", size: "38", stock_quantity: 5 },
      { sku: "QSA-PACK-BEIGE-39", color: "Beige", size: "39", stock_quantity: 2 },
      { sku: "QSA-PACK-NOIR-38", color: "Noir", size: "38", stock_quantity: 1 },
    ],
  },
  {
    id: "ht-001",
    title: "Smart Watch Pro - HighTech",
    description: "Montre connectée intelligente: notifications, sport, santé. Design premium et autonomie fiable.",
    base_wholesale_price: 150,
    final_retail_price: 0,
    images: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1200&auto=format&fit=crop",
    ],
    videos: [],
    is_global_brand: false,
    supplier_id: "affilo_ma",
    supplier_name: "Affilo.ma (Chouraka/CodAffiliate)",
    delivery_fee: 37,
    brand_sector: "hightech",
    category: "Smart Gadgets",
    variants: [
      { sku: "HT-SW-BLK", color: "Noir", size: "Standard", stock_quantity: 12 },
      { sku: "HT-SW-SLV", color: "Argent", size: "Standard", stock_quantity: 4 },
    ],
  },
];

export function getProducts(): Product[] {
  return RAW_PRODUCTS.map((p) => withComputedPrice(p));
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function getProductsBySector(sector: Product["brand_sector"]): Product[] {
  return getProducts().filter((p) => p.brand_sector === sector);
}

export const BRAND_SECTORS = [
  { key: "queen-stylish", label: "Queen Stylish", ar: "كوين ستايلش", desc: "ملابس وبيجامات نسائية راقية" },
  { key: "king-stylish", label: "King Stylish", ar: "كينغ ستايلش", desc: "أزياء رجالية مميزة" },
  { key: "qs-accessories", label: "QS Accessories", ar: "كيو إس أكسسوارات", desc: "أحذية، حقائب وباكات فاخرة" },
  { key: "hightech", label: "HighTech", ar: "هاي تك", desc: "إلكترونيات وأدوات ذكية" },
] as const;
