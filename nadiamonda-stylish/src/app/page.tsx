import dynamic from "next/dynamic";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProducts, BRAND_SECTORS } from "@/lib/products";

const Hero3D = dynamic(() => import("@/components/Hero3D"), {
  ssr: false,
  loading: () => <div className="w-full h-[360px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-[#0B192C] border border-[#1A2F4C] flex items-center justify-center text-[#D4AF37]">جاري تحميل العرض الثلاثي الأبعاد...</div>,
});

const sectorMeta: Record<string, { badge: string; title: string; subtitle: string; accent: string }> = {
  "queen-stylish": { badge: "Queen Stylish", title: "أزياء وبيجامات نسائية راقية", subtitle: "تشكيلة أنيقة مختارة للمرأة العصرية.", accent: "#D4AF37" },
  "king-stylish": { badge: "King Stylish", title: "أزياء رجالية مميزة", subtitle: "ستايل رجالي قوي بجودة وسعر ذكي.", accent: "#008080" },
  "qs-accessories": { badge: "QS Accessories", title: "أحذية، حقائب وباكات فاخرة", subtitle: "إكسسوارات فخمة تكمل إطلالتك.", accent: "#D4AF37" },
  "hightech": { badge: "HighTech", title: "إلكترونيات وأدوات ذكية", subtitle: "Gadgets عصرية بحياة أسهل.", accent: "#008080" },
};

export default function HomePage() {
  const products = getProducts();

  return (
    <div>
      <section className="bg-[#F7F7F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#008080] bg-white border border-gray-200 rounded-full px-4 py-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                Multi-Brand Premium Store
              </p>
              <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold leading-tight text-[#0B192C]">
                Nadiamonda <span className="text-[#D4AF37]">Stylish</span>
                <span className="block text-2xl sm:text-3xl text-[#0B192C] mt-3" dir="rtl">نادياموندا ستايلش</span>
              </h1>
              <p className="mt-5 text-gray-600 text-base sm:text-lg leading-8 max-w-xl">
                مظلة واحدة تجمع 4 علامات شقيقة: <span className="font-semibold text-[#0B192C]">Queen Stylish</span>، <span className="font-semibold text-[#0B192C]">King Stylish</span>، <span className="font-semibold text-[#0B192C]">QS Accessories</span> و <span className="font-semibold text-[#0B192C]">HighTech</span>. تسوق بثقة مع الدفع عند الاستلام.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="#queen-stylish" className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#008080] hover:bg-[#006666] text-white font-bold transition-colors shadow-md">تسوق الآن</Link>
                <Link href="/a-propos" className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-white border border-gray-300 text-[#0B192C] font-bold hover:border-[#D4AF37] transition-colors">من نحن</Link>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4 max-w-lg">
                <div className="bg-white border border-gray-200 rounded-xl p-4"><div className="text-[#D4AF37] font-extrabold text-lg">COD</div><div className="text-xs text-gray-500 mt-1">الدفع عند الاستلام</div></div>
                <div className="bg-white border border-gray-200 rounded-xl p-4"><div className="text-[#D4AF37] font-extrabold text-lg">2-5</div><div className="text-xs text-gray-500 mt-1">أيام عمل للتوصيل</div></div>
                <div className="bg-white border border-gray-200 rounded-xl p-4"><div className="text-[#D4AF37] font-extrabold text-lg">7</div><div className="text-xs text-gray-500 mt-1">أيام للاستبدال</div></div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <Hero3D />
              <p className="mt-3 text-center text-xs text-gray-500">حرّك الماوس أو المس الشاشة لاستكشاف العرض الثلاثي الأبعاد</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {[
              { t: "الدفع عند الاستلام", d: "أدِ الفاتورة عند التسليم" },
              { t: "المعاينة أمام الموزع", d: "قبل الأداء (بدون تقييس)" },
              { t: "توصيل 2-5 أيام", d: "لجميع مدن المغرب" },
              { t: "استبدال خلال 7 أيام", d: "لعيب أو خطأ مقاس/لون" },
            ].map((i) => (
              <div key={i.t} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#008080]/10 text-[#008080] text-xs font-bold">✓</span>
                <div><p className="font-semibold text-[#0B192C]">{i.t}</p><p className="text-gray-500 text-xs mt-0.5">{i.d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {BRAND_SECTORS.map((sector) => {
        const items = products.filter((p) => p.brand_sector === sector.key);
        const meta = sectorMeta[sector.key];
        return (
          <section key={sector.key} id={sector.key} className="bg-[#F7F7F5]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 border-b border-gray-200 last:border-b-0">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="font-bold text-sm tracking-wide" style={{ color: meta.accent }}>{meta.badge}</p>
                  <h2 className="text-3xl font-extrabold text-[#0B192C] mt-2">{meta.title}</h2>
                  <p className="text-gray-600 mt-2">{meta.subtitle}</p>
                </div>
                <span className="hidden sm:inline-flex text-xs bg-white border border-gray-200 text-gray-600 px-3 py-1 rounded-full">{items.length} منتجات</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-[#0B192C] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">اطلبي بثقة. <span className="text-[#D4AF37]">ادفعي عند الاستلام.</span></h2>
            <p className="mt-3 text-gray-300 max-w-2xl leading-7">نؤكد الطلب هاتفياً قبل الشحن. المعاينة أمام الموزع ممكنة قبل الأداء، مع منع التقييس عند الاستلام حفاظاً على جودة المنتج.</p>
          </div>
          <Link href="#queen-stylish" className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-[#008080] hover:bg-[#006666] text-white font-bold transition-colors shrink-0">اكتشف المجموعات</Link>
        </div>
      </section>
    </div>
  );
}
