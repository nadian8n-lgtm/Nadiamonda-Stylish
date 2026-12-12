import type { Metadata } from "next";
export const metadata: Metadata = { title: "Conditions Générales de Vente (CGV) | Nadiamonda Stylish" };

export default function CGVPage() {
  return (
    <div className="bg-[#F7F7F5]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10">
          <p className="text-[#008080] font-bold text-sm mb-2">Nadiamonda Stylish / نادياموندا ستايلش</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] mb-6">Conditions Générales de Vente (CGV)</h1>
          <p className="text-sm text-gray-500 mb-8">Conformes à la loi marocaine de protection du consommateur (Loi 31-08).</p>
          <div className="space-y-8 text-gray-700 leading-8">
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">1. Objet</h2>
              <p>Les présentes CGV régissent les achats effectués sur <strong>Nadiamonda Stylish (نادياموندا ستايلش)</strong>, boutique multi-marques opérant au Maroc via le modèle Cash on Delivery (COD).</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">2. Paiement à la livraison (COD)</h2>
              <p>Le paiement s&apos;effectue <strong>en espèces à la livraison</strong> au transporteur/distributeur. Aucun paiement en ligne n&apos;est requis lors de la commande.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">3. Vérification avant paiement & interdiction d&apos;essayage</h2>
              <p>Le client dispose du droit de <strong>vérification manuelle du colis devant le transporteur</strong> avant le paiement (contrôle visuel de l&apos;emballage, de la conformité apparente, de la couleur/taille/variante).</p>
              <p className="mt-3 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 font-semibold">
                التقييس ممنوع عند الاستلام — Les essayages (fittings) sont strictement interdits avant le paiement final au transporteur.
              </p>
              <p className="mt-3">Cette règle protège l&apos;hygiène et l&apos;état neuf des produits. La vérification autorisée est l&apos;inspection visuelle devant le livreur, sans essayage.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">4. Délais de livraison</h2>
              <p>Le délai de livraison standard est de <strong>2 à 5 jours ouvrables</strong> à travers le Maroc, après confirmation téléphonique de la commande.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">5. Confirmation et annulation</h2>
              <p>Notre équipe peut appeler le client pour confirmer la commande (nom, téléphone, ville, adresse, variante). Une commande non confirmée peut être annulée.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">6. Prix</h2>
              <p>Les prix affichés sont en MAD et incluent la marge commerciale et les frais logistiques selon la configuration du produit. Le prix final affiché est le prix à payer à la livraison (sauf mention contraire claire).</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">7. Droit applicable</h2>
              <p>Les présentes CGV sont régies par le droit marocain, notamment la Loi 31-08 relative à la protection du consommateur dans le cadre du commerce électronique.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
