"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import CodCheckoutForm from "./CodCheckoutForm";

export default function ProductPurchaseSection({ product }: { product: Product }) {
  const [selectedSku, setSelectedSku] = useState<string>(product.variants[0]?.sku ?? "");
  const selectedVariant = useMemo(() => product.variants.find((v) => v.sku === selectedSku) ?? null, [product.variants, selectedSku]);
  const totalStock = product.variants.reduce((s, v) => s + v.stock_quantity, 0);

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-500">السعر النهائي</p>
            <p className="text-3xl font-extrabold text-[#0B192C]">{product.final_retail_price} <span className="text-base font-semibold text-gray-500">MAD</span></p>
          </div>
          <div className="text-left">
            <p className="text-xs text-gray-500">المخزون الكلي</p>
            <p className={`font-bold ${totalStock > 0 ? "text-emerald-600" : "text-red-600"}`}>{totalStock > 0 ? `${totalStock} متوفر` : "نفد المخزون"}</p>
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-semibold text-[#0B192C]">اختر اللون / المقاس</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {product.variants.map((v) => {
              const active = v.sku === selectedSku;
              const out = v.stock_quantity <= 0;
              return (
                <button key={v.sku} type="button" onClick={() => setSelectedSku(v.sku)}
                  className={`text-right rounded-lg border px-3 py-3 transition-all ${active ? "border-[#008080] bg-[#008080]/5 ring-1 ring-[#008080]" : "border-gray-200 bg-white hover:border-gray-300"} ${out ? "opacity-60" : ""}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#0B192C]">{v.color} / {v.size}</span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${out ? "bg-gray-200 text-gray-600" : v.stock_quantity < 5 ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}>
                      {out ? "نفد" : `${v.stock_quantity} متبقي`}
                    </span>
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1">SKU: {v.sku}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 p-3 rounded-lg bg-[#F7F7F5] border border-gray-200 text-xs text-gray-600 leading-6">
          <span className="font-semibold text-[#0B192C]">الدفع عند الاستلام:</span> المعاينة أمام الموزع مسموحة قبل الأداء. <span className="text-red-600 font-semibold">التقييس ممنوع عند الاستلام.</span> التوصيل خلال 2-5 أيام عمل.
        </div>
      </div>

      <CodCheckoutForm product={product} selectedVariant={selectedVariant} />
    </div>
  );
}
