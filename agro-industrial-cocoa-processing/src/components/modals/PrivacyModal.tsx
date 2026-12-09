import React from 'react';
import { X, Shield, Lock, Eye, Mail, Database } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    >
      <div className="bg-[#FFFFFF] text-[#221510] w-full max-w-3xl max-h-[85vh] rounded-[8px] flex flex-col border border-[#d8cfc4]">
        {/* En-tête */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5ded6] bg-[#f9f6f0]">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#7A561C]" />
            <h2 id="privacy-modal-title" className="font-title text-lg font-bold text-[#221510]">
              Politique de Confidentialité & Protection des Données — LEB-TIC SARL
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
              <Lock className="w-4 h-4 text-[#7A561C]" />
              1. Responsable de Traitement et Finalités B2B
            </h3>
            <p>
              <strong>LEB-TIC SARL</strong> s'engage à protéger les informations professionnelles collectées dans le cadre de ses échanges commerciaux et techniques inter-entreprises.
            </p>
            <p>
              Les données recueillies via nos formulaires (demande de cotation cacao, demande d'échantillons, projet informatique/cybersécurité, partenariat et téléchargement de fiches techniques) servent exclusivement à l'instruction de votre demande.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-title font-bold text-sm md:text-base text-[#221510] flex items-center gap-2">
              <Database className="w-4 h-4 text-[#7A561C]" />
              2. Nature des Données et Durée de Conservation
            </h3>
            <p>
              Nous collectons uniquement les coordonnées professionnelles strictement nécessaires au suivi de votre dossier : identité du contact, raison sociale, courriel professionnel, téléphone, pays et description du besoin.
            </p>
            <p>
              Les demandes de contact et de cotation sont conservées pendant la durée nécessaire au traitement de la relation commerciale (maximum 3 ans après le dernier contact actif pour la prospection B2B).
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-title font-bold text-sm md:text-base text-[#221510] flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#7A561C]" />
              3. Sécurité et Non-Cession
            </h3>
            <p>
              Aucune donnée collectée n'est vendue, louée ou cédée à des tiers à des fins publicitaires. L'accès aux dossiers enregistrés est strictement limité aux responsables habilités de LEB-TIC SARL.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="font-title font-bold text-sm md:text-base text-[#221510] flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#7A561C]" />
              4. Exercice de vos Droits
            </h3>
            <p>
              Vous disposez d'un droit d'accès, de rectification et de suppression de vos informations professionnelles en formulant votre demande via le portail de contact officiel de LEB-TIC SARL.
            </p>
            <p className="font-mono text-xs bg-[#f9f6f0] p-2.5 rounded-[4px] border border-[#e5ded6] text-[#221510]">
              Responsable : LEB-TIC SARL — République de Côte d'Ivoire (Courriel officiel DPO & adresse postale à compléter lors de la mise en production).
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
