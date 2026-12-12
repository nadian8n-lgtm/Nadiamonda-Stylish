import type { Metadata } from "next";
export const metadata: Metadata = { title: "Politique de Retour | Nadiamonda Stylish" };

export default function RetourPage() {
  return (
    <div className="bg-[#F7F7F5]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10">
          <p className="text-[#008080] font-bold text-sm mb-2">Nadiamonda Stylish / نادياموندا ستايلش</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] mb-6">Politique de Retour & d&apos;Échange</h1>
          <p className="text-sm text-gray-500 mb-8">Fenêtre claire de 7 jours pour les échanges éligibles.</p>
          <div className="space-y-8 text-gray-700 leading-8">
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">1. Fenêtre de 7 jours</h2>
              <p>Le client dispose d&apos;une fenêtre de <strong>7 jours après la livraison</strong> pour demander un échange, à compter de la date de réception du colis.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">2. Cas éligibles</h2>
              <ul className="list-disc pr-6 space-y-2">
                <li>Anomalie structurelle / défaut de fabrication (localized structural anomaly).</li>
                <li>Article endommagé à la réception.</li>
                <li>Erreur de taille, couleur ou variante par rapport à la commande confirmée.</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">3. Procédure</h2>
              <ol className="list-decimal pr-6 space-y-2">
                <li>Contacter le support client dans les 7 jours avec les détails de la commande.</li>
                <li>Fournir des photos/vidéo du problème si possible.</li>
                <li>Après validation, l&apos;échange est coordonné avec le partenaire logistique/fournisseur.</li>
              </ol>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">4. Conditions</h2>
              <p>L&apos;article doit être dans son état d&apos;origine, non utilisé abusivement, avec emballage/accessoires si possible. Les demandes hors fenêtre de 7 jours ou liées à une mauvaise utilisation ne sont pas éligibles.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">5. Rappel important</h2>
              <p>À la livraison, le client peut inspecter visuellement le colis devant le transporteur avant paiement. <strong>التقييس ممنوع عند الاستلام</strong> (les essayages sont interdits avant paiement).</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
