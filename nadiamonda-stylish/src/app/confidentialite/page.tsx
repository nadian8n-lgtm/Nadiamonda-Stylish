import type { Metadata } from "next";
export const metadata: Metadata = { title: "Politique de Confidentialité | Nadiamonda Stylish" };

export default function ConfidentialitePage() {
  return (
    <div className="bg-[#F7F7F5]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10">
          <p className="text-[#008080] font-bold text-sm mb-2">Nadiamonda Stylish / نادياموندا ستايلش</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] mb-6">Politique de Confidentialité</h1>
          <p className="text-sm text-gray-500 mb-8">Conformité aux critères nationaux de protection des données (CNDP - Loi 09-08).</p>
          <div className="space-y-8 text-gray-700 leading-8">
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">1. Données collectées</h2>
              <p>Lors d&apos;une commande COD, nous collectons uniquement les informations nécessaires à l&apos;exécution logistique :</p>
              <ul className="list-disc pr-6 mt-3 space-y-2">
                <li>Nom complet</li>
                <li>Numéro de téléphone opérationnel</li>
                <li>Ville et adresse de livraison</li>
                <li>Détails de commande (produit, variante, quantité, prix)</li>
              </ul>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">2. Finalité</h2>
              <p>Les métriques et données utilisateur sont capturées <strong>purement pour l&apos;exécution logistique</strong> : confirmation téléphonique, expédition, livraison, suivi de commande et gestion des échanges. Aucune revente ni exploitation publicitaire abusive des données personnelles.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">3. Conformité CNDP</h2>
              <p>Le traitement est réalisé en conformité stricte avec les critères nationaux de la <strong>CNDP (Commission Nationale de contrôle de la protection des Données à caractère Personnel)</strong> et la loi marocaine 09-08.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">4. Partage limité</h2>
              <p>Les données sont partagées uniquement avec les acteurs nécessaires à la commande : transporteur/logistique et fournisseur de fulfillment (Affilo.ma, Pyjama Chamal, Rosans/Chouraka selon le produit), exclusivement pour traiter la commande.</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B192C] mb-3">5. Sécurité</h2>
              <p>Les clés API fournisseurs sont stockées côté serveur (variables d&apos;environnement) et ne sont jamais exposées au navigateur. Les communications passent par HTTPS.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
