import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";

const sectorLabel: Record<string, string> = {
  "queen-stylish": "Queen Stylish",
  "king-stylish": "King Stylish",
  "qs-accessories": "QS Accessories",
  "hightech": "HighTech",
};

export default function ProductCard({ product }: { product: Product }) {
  const totalStock = product.variants.reduce((s, v) => s + v.stock_quantity, 0);
  return (
    <Link href={`/produits/${product.id}`} className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-luxe transition-all duration-300 flex flex-col">
      <div className="relative aspect-square bg-[#f3f3f1] overflow-hidden">
        <Image src={product.images[0]} alt={product.title} fill className="object-cover group-hover:scale-[1.03] transition-transform duration-500" sizes="(max-width: 768px) 100vw, 25vw" />
        <span className="absolute top-3 left-3 bg-[#0B192C]/90 text-[#D4AF37] text-[11px] font-semibold px-3 py-1 rounded-full">
          {sectorLabel[product.brand_sector] || product.category}
        </span>
        {totalStock > 0 && totalStock < 5 && (
          <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">كمية محدودة</span>
        )}
        {totalStock === 0 && (
          <span className="absolute top-3 right-3 bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full">نفد المخزون</span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-[11px] text-[#008080] font-semibold">{product.category}</p>
        <h3 className="font-bold text-[#0B192C] text-base leading-6 line-clamp-2 min-h-[48px]">{product.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 min-h-[40px]">{product.description}</p>
        <div className="mt-auto pt-2 flex items-end justify-between gap-3">
          <div>
            <div className="text-2xl font-extrabold text-[#0B192C]">{product.final_retail_price} <span className="text-sm font-semibold text-gray-500">MAD</span></div>
            <div className="text-[11px] text-gray-400 mt-0.5">الدفع عند الاستلام</div>
          </div>
          <span className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#008080] text-white text-sm font-bold group-hover:bg-[#006666] transition-colors">اطلب الآن</span>
        </div>
      </div>
    </Link>
  );
}
