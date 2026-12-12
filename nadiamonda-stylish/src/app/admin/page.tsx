import { getProducts } from "@/lib/products";
import { calculateFinalRetailPrice } from "@/lib/pricing";

export const metadata = { title: "Admin Pricing | Nadiamonda Stylish" };

export default function AdminPage() {
  const products = getProducts();
  return (
    <div className="bg-[#F7F7F5] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <p className="text-[#008080] font-bold text-sm">Admin / لوحة التحكم</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] mt-2">محرك التسعير الشرطي + التقريب النفسي</h1>
        <p className="text-gray-600 mt-3 max-w-3xl leading-7">يتم حساب السعر النهائي تلقائياً حسب نوع المنتج (Global Brand / Local) مع إضافة مصاريف التوصيل ثم تطبيق تقريب نفسي (Charm Pricing).</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-8">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="font-bold text-[#0B192C] mb-2">Strategy A — Global Brand</h2>
            <p className="text-sm text-gray-600 mb-3">عندما <code className="bg-gray-100 px-1 rounded">is_global_brand === true</code></p>
            <div className="font-mono text-sm bg-[#F7F7F5] border border-gray-200 rounded-lg p-3 text-[#0B192C]" dir="ltr">
              basePrice = (base_wholesale_price × 2) + 120 + deliveryFee
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="font-bold text-[#0B192C] mb-2">Strategy B — Normal / Local</h2>
            <p className="text-sm text-gray-600 mb-3">عندما <code className="bg-gray-100 px-1 rounded">is_global_brand === false</code></p>
            <div className="font-mono text-sm bg-[#F7F7F5] border border-gray-200 rounded-lg p-3 text-[#0B192C]" dir="ltr">
              basePrice = base_wholesale_price + 100 + deliveryFee
            </div>
          </div>
        </div>

        <div className="bg-[#0B192C] text-white rounded-xl p-5 border border-[#1A2F4C] mb-8">
          <h2 className="font-bold text-[#D4AF37] mb-2">STEP 2 — Psychological Charm Rounding</h2>
          <p className="text-sm text-gray-300 leading-7">بعد الحساب يتم تقريب السعر إلى نهاية جذابة نفسياً: <span className="font-mono text-white">19 / 29 / 39 / 49 / 59 / 69 / 79 / 89 / 99</span>. مثال: 212 → 219، 305 → 309/319 حسب العتبة.</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200">
            <h2 className="font-bold text-[#0B192C] text-lg">تطبيق التسعير على الكتالوج</h2>
            <p className="text-xs text-gray-500 mt-1">سعر الجملة مخفي عن الزبون ويُستخدم فقط للحساب على الخادم.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[980px]">
              <thead className="bg-[#F7F7F5] text-[#0B192C]">
                <tr>
                  <th className="text-right px-4 py-3 font-semibold">المنتج</th>
                  <th className="text-right px-4 py-3 font-semibold">المورّد</th>
                  <th className="text-right px-4 py-3 font-semibold">Global?</th>
                  <th className="text-right px-4 py-3 font-semibold">جملة (سري)</th>
                  <th className="text-right px-4 py-3 font-semibold">توصيل</th>
                  <th className="text-right px-4 py-3 font-semibold">السعر النهائي</th>
                  <th className="text-right px-4 py-3 font-semibold">المعادلة</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => {
                  const delivery = p.delivery_fee ?? 37;
                  const formula = p.is_global_brand
                    ? `(${p.base_wholesale_price}×2)+120+${delivery}`
                    : `${p.base_wholesale_price}+100+${delivery}`;
                  return (
                    <tr key={p.id} className="border-t border-gray-100 align-top">
                      <td className="px-4 py-3"><div className="font-semibold text-[#0B192C]">{p.title}</div><div className="text-xs text-gray-400">{p.id}</div></td>
                      <td className="px-4 py-3 text-gray-600">{p.supplier_name}</td>
                      <td className="px-4 py-3">{p.is_global_brand ? <span className="text-xs font-bold px-2 py-1 rounded bg-[#D4AF37]/15 text-[#8a6a12]">YES</span> : <span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 text-gray-600">NO</span>}</td>
                      <td className="px-4 py-3 font-mono">{p.base_wholesale_price} MAD</td>
                      <td className="px-4 py-3 font-mono">{delivery} MAD</td>
                      <td className="px-4 py-3 font-bold text-[#008080]">{p.final_retail_price} MAD</td>
                      <td className="px-4 py-3 text-xs text-gray-600 font-mono" dir="ltr">{formula} → charm round → {calculateFinalRetailPrice(p)} MAD</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
