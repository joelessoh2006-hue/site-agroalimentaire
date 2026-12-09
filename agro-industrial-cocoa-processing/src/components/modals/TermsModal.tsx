import React from 'react';
import { X, FileText, Anchor, ShieldCheck, Scale } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <div className="bg-[#FFFFFF] text-[#221510] w-full max-w-3xl max-h-[85vh] rounded-[8px] flex flex-col border border-[#d8cfc4]">
        {/* En-tête */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5ded6] bg-[#f9f6f0]">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#7A561C]" />
            <h2 id="terms-modal-title" className="font-title text-lg font-bold text-[#221510]">
              Conditions Générales B2B & Cadre Contractuel — LEB-TIC SARL
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-1 text-[#5c4033] hover:text-[#221510] transition-colors rounded-[4px] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Corps défilable */}
        <div className="overflow-y-auto p-6 space-y-6 text-xs md:text-sm text-[#443831] leading-relaxed">
          <section className="space-y-2">
            <h3 className="font-title font-bold text-sm md:text-base text-[#221510] flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#7A561C]" />
              1. Champ d'application et Identification
            </h3>
            <p>
              Les présentes Conditions Générales encadrent les relations commerciales et techniques conclues par <strong>LEB-TIC SARL</strong> (société de droit ivoirien) dans ses deux pôles d'activité : (1) le négoce, l'approvisionnement, la commercialisation et la distribution de produits dérivés du cacao (beurre, masse et poudre de cacao), et (2) les prestations de conseil, ingénierie informatique, infrastructures technologiques et cybersécurité.
            </p>
            <p className="text-[11px] font-mono text-[#5c4033] bg-[#f9f6f0] p-2.5 rounded-[4px] border border-[#e5ded6]">
              Raison sociale : LEB-TIC SARL — République de Côte d'Ivoire. (Coordonnées d'immatriculation RCCM, NIF et siège social complet à renseigner par LEB-TIC SARL avant mise en production).
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-title font-bold text-sm md:text-base text-[#221510] flex items-center gap-2">
              <Anchor className="w-4 h-4 text-[#7A561C]" />
              2. Négoce Agro-industriel, Incoterms 2020 & Réseau Partenaire
            </h3>
            <p>
              Dans le cadre de son pôle Agro-industrie, LEB-TIC SARL s'appuie sur un réseau de fournisseurs et de partenaires industriels qualifiés. Les expéditions internationales sont régies par les Incoterms 2020 convenus au contrat (notamment FOB / CIF selon destination).
            </p>
            <p>
              Les spécifications physico-chimiques, les conditionnements et les tolérances de livraison sont arrêtés contradictoirement sur la cotation finale et confirmés par les documents qualité transmis par le fournisseur partenaire avant expédition.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-title font-bold text-sm md:text-base text-[#221510] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#7A561C]" />
              3. Prestations Technologies (TIC) & Confidentialité Projet
            </h3>
            <p>
              Les missions de conseil, d'ingénierie logicielle, d'architecture d'infrastructure et d'audit de cybersécurité font l'objet d'une proposition technique et financière dédiée, accompagnée d'engagements stricts de confidentialité et de propriété intellectuelle définis au contrat de service.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-title font-bold text-sm md:text-base text-[#221510]">
              4. Vérification des Offres & Règlement
            </h3>
            <p>
              Toute commande ou demande de cotation déposée sur ce portail fait l'objet d'une confirmation écrite directe par un représentant habilité de LEB-TIC SARL. Aucune transaction commerciale n'est conclue automatiquement en ligne sur ce site.
            </p>
          </section>
        </div>

        {/* Pied de modale */}
        <div className="px-6 py-4 border-t border-[#e5ded6] bg-[#f9f6f0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2.5 bg-[#221510] hover:bg-[#3c251c] text-[#F8F4EE] text-xs font-semibold rounded-[6px] transition-colors cursor-pointer"
          >
            Fermer le document
          </button>
        </div>
      </div>
    </div>
  );
};
