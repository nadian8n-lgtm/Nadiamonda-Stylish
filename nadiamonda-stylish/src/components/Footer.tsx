import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0B192C] text-gray-200 mt-16 border-t border-[#1A2F4C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-extrabold text-white">Nadiamonda <span className="text-[#D4AF37]">Stylish</span></h3>
            <p className="text-[#D4AF37] font-semibold mt-1" dir="rtl">نادياموندا ستايلش</p>
            <p className="mt-4 text-sm leading-7 text-gray-300">
              متجر متعدد العلامات الفاخرة للسوق المغربي. الدفع عند الاستلام، جودة منتقاة، وتوصيل سريع.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Sister Brands</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/#queen-stylish" className="hover:text-[#D4AF37]">Queen Stylish</Link></li>
              <li><Link href="/#king-stylish" className="hover:text-[#D4AF37]">King Stylish</Link></li>
              <li><Link href="/#qs-accessories" className="hover:text-[#D4AF37]">QS Accessories</Link></li>
              <li><Link href="/#hightech" className="hover:text-[#D4AF37]">HighTech</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Informations Légales</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/cgv" className="hover:text-[#D4AF37] transition-colors">Conditions Générales de Vente (CGV)</Link></li>
              <li><Link href="/confidentialite" className="hover:text-[#D4AF37] transition-colors">Politique de Confidentialité</Link></li>
              <li><Link href="/retour" className="hover:text-[#D4AF37] transition-colors">Politique de Retour</Link></li>
              <li><Link href="/a-propos" className="hover:text-[#D4AF37] transition-colors">À Propos de Nous</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">الثقة والخدمة</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex gap-2"><span className="text-[#D4AF37]">✓</span><span>الدفع عند الاستلام (COD)</span></li>
              <li className="flex gap-2"><span className="text-[#D4AF37]">✓</span><span>التقييس ممنوع عند الاستلام</span></li>
              <li className="flex gap-2"><span className="text-[#D4AF37]">✓</span><span>المعاينة أمام الموزع قبل الأداء</span></li>
              <li className="flex gap-2"><span className="text-[#D4AF37]">✓</span><span>توصيل 2-5 أيام عمل</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-[#1A2F4C] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Nadiamonda Stylish - نادياموندا ستايلش. Tous droits réservés.</p>
          <p>Conforme à la loi marocaine de protection du consommateur (Loi 31-08) &amp; CNDP.</p>
        </div>
      </div>
    </footer>
  );
}
