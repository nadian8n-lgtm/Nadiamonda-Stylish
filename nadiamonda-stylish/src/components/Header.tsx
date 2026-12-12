import Link from "next/link";
import Image from "next/image";

const sectors = [
  { href: "/#queen-stylish", label: "Queen Stylish" },
  { href: "/#king-stylish", label: "King Stylish" },
  { href: "/#qs-accessories", label: "QS Accessories" },
  { href: "/#hightech", label: "HighTech" },
];

export default function Header() {
  return (
    <header className="bg-[#0B192C] text-white sticky top-0 z-50 border-b border-[#1A2F4C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* dir=ltr enforces: typography LEFT, logo icon RIGHT */}
        <div className="h-20 flex items-center justify-between gap-4" dir="ltr">
          <Link href="/" className="flex flex-col leading-tight select-none shrink-0">
            <span className="text-xl sm:text-2xl font-extrabold tracking-wide text-white">
              Nadiamonda <span className="text-[#D4AF37]">Stylish</span>
            </span>
            <span className="text-sm text-[#D4AF37] font-semibold" dir="rtl">
              نادياموندا ستايلش
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
            {sectors.map((s) => (
              <Link key={s.href} href={s.href} className="hover:text-[#D4AF37] transition-colors whitespace-nowrap">
                {s.label}
              </Link>
            ))}
            <Link href="/admin" className="text-[#008080] hover:text-[#D4AF37] transition-colors">Admin</Link>
          </nav>

          <Link href="/" className="shrink-0 flex items-center gap-3" aria-label="Nadiamonda Stylish Home">
            <div className="hidden sm:block text-right mr-1">
              <div className="text-[10px] tracking-[0.25em] text-gray-300 uppercase">Premium</div>
              <div className="text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase">Fashion Mall</div>
            </div>
            <div className="relative w-14 h-14 rounded-xl overflow-hidden ring-1 ring-[#D4AF37]/40 bg-[#0B192C]">
              <Image src="/logo.png" alt="Nadiamonda Stylish logo" fill className="object-contain p-0.5" priority />
            </div>
          </Link>
        </div>
        {/* Mobile nav */}
        <nav className="lg:hidden flex gap-4 pb-3 overflow-x-auto text-xs font-medium border-t border-[#1A2F4C] pt-2" dir="ltr">
          {sectors.map((s) => (
            <Link key={s.href} href={s.href} className="hover:text-[#D4AF37] transition-colors whitespace-nowrap">
              {s.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
