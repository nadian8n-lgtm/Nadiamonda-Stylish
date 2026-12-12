import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById, getProducts } from "@/lib/products";
import ProductPurchaseSection from "@/components/ProductPurchaseSection";

type Props = { params: { id: string } };

export function generateStaticParams() { return getProducts().map((p) => ({ id: p.id })); }

export function generateMetadata({ params }: Props) {
  const product = getProductById(params.id);
  if (!product) return { title: "Produit introuvable | Nadiamonda Stylish" };
  return { title: `${product.title} | Nadiamonda Stylish`, description: product.description };
}

export default function ProductPage({ params }: Props) {
  const product = getProductById(params.id);
  if (!product) notFound();

  return (
    <div className="bg-[#F7F7F5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-6 text-sm text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[#008080]">الرئيسية</Link>
          <span>/</span>
          <Link href={`/#${product.brand_sector}`} className="hover:text-[#008080]">{product.brand_sector}</Link>
          <span>/</span>
          <span className="text-[#0B192C] font-medium line-clamp-1">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-gray-200">
              <Image src={product.images[0]} alt={product.title} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.slice(0, 4).map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-white border border-gray-200">
                    <Image src={img} alt={`${product.title} ${i + 1}`} fill className="object-cover" sizes="10vw" />
                  </div>
                ))}
              </div>
            )}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="font-bold text-[#0B192C] text-lg mb-2">وصف المنتج</h2>
              <p className="text-gray-600 leading-8 text-sm">{product.description}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#0B192C]/5 text-[#0B192C] border border-gray-200">المورّد: {product.supplier_name}</span>
                <span className="px-3 py-1 rounded-full bg-[#008080]/10 text-[#008080] border border-[#008080]/20">الدفع عند الاستلام</span>
                <span className="px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#8a6a12] border border-[#D4AF37]/30">{product.is_global_brand ? "Global Brand" : "Local Selection"}</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#008080] mb-2">{product.category}</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] leading-tight">{product.title}</h1>
            <p className="mt-3 text-gray-600 leading-7">{product.description}</p>
            <div className="mt-6"><ProductPurchaseSection product={product} /></div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-white border border-gray-200 rounded-lg p-3 text-center"><div className="font-semibold text-[#0B192C]">🚚 توصيل 2-5 أيام</div><div className="text-gray-500 mt-1">لجميع مدن المغرب</div></div>
              <div className="bg-white border border-gray-200 rounded-lg p-3 text-center"><div className="font-semibold text-[#0B192C]">💵 معاينة قبل الأداء</div><div className="text-gray-500 mt-1">التقييس ممنوع</div></div>
              <div className="bg-white border border-gray-200 rounded-lg p-3 text-center"><div className="font-semibold text-[#0B192C]">↩️ استبدال 7 أيام</div><div className="text-gray-500 mt-1">لعيب أو خطأ</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
