import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "À Propos de Nous | Nadiamonda Stylish" };

export default function AProposPage() {
  return (
    <div className="bg-[#F7F7F5]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10">
          <p className="text-[#008080] font-bold text-sm mb-2">Nadiamonda Stylish / نادياموندا ستايلش</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] mb-6">À Propos de Nous</h1>
          <div className="space-y-8 text-gray-700 leading-8">
            <section>
              <p><strong>Nadiamonda Stylish (نادياموندا ستايلش)</strong> est une vitrine e-commerce multi-marques premium dédiée au marché marocain. Notre modèle combine sélection soignée, automatisation des commandes COD et expérience d&apos;achat simple et fiable.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">Nos 4 marques sœurs</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li><strong>Queen Stylish</strong> — Vêtements et pyjamas femme haut de gamme.</li>
                <li><strong>King Stylish</strong> — Mode et outfits homme.</li>
                <li><strong>QS Accessories</strong> — Chaussures, sacs et packs luxe.</li>
                <li><strong>HighTech</strong> — Électronique et gadgets intelligents.</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">Notre engagement</h2>
              <p>Nous offrons une expérience COD transparente : confirmation téléphonique, inspection visuelle devant le transporteur avant paiement (sans essayage), livraison en 2 à 5 jours ouvrables, et politique d&apos;échange claire de 7 jours.</p>
            </section>
            <div className="pt-2">
              <Link href="/#queen-stylish" className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#008080] hover:bg-[#006666] text-white font-bold transition-colors">Découvrir les collections</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
