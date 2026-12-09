import React from 'react';
import { QUALITY_CERTIFICATIONS, LAB_ASSAY_PROTOCOLS } from '../../data/qualityData';
import { FileSpreadsheet } from 'lucide-react';

interface QualityViewProps {
  onOpenCoa: () => void;
  onNavigate: (view: string) => void;
}

export const QualityView: React.FC<QualityViewProps> = ({
  onOpenCoa,
}) => {
  return (
    <div className="space-y-16">
      {/* 1. Header Section */}
      <div className="border-b border-[#E4DDD3] pb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#7A561C] uppercase tracking-wider font-bold">
          <span>EXIGENCES QUALITÉ · RÉFÉRENTIELS PARTENAIRES</span>
          <span>·</span>
          <span>LEB-TIC SARL</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#221510]">
              Standards Qualité & Contrôles Partenaires Cacao
            </h1>
            <p className="font-body text-sm text-[#4f4541] max-w-2xl mt-1 leading-relaxed">
              Dans son activité de négoce et de distribution, LEB-TIC SARL sélectionne des partenaires industriels répondant aux référentiels internationaux de sécurité sanitaire (Codex Alimentarius, réglementation UE, analyses métaux lourds et microbiologie).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCoa}
              className="min-h-[44px] px-4 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors inline-flex items-center gap-2 cursor-pointer border border-[#b08745]"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Spécimen Certificat CoA</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Référentiels & Certifications Recherchés chez nos Partenaires */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E4DDD3]/60 pb-3">
          <div>
            <span className="font-mono text-xs text-[#7A561C] uppercase tracking-wider font-bold">
              CADRE NORMATIF INTERNATIONAL
            </span>
            <h2 className="font-display text-2xl font-bold text-[#221510] mt-0.5">
              Référentiels & Agréments de la Filière Cacao
            </h2>
          </div>
          <span className="text-xs text-[#57534E]">
            Vérifiés selon les exigences du marché client et la disponibilité des lots partenaires
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {QUALITY_CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-5 space-y-3 flex flex-col justify-between hover:border-[#7A561C] transition-colors group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-[#F8F4EE] text-[#4A2C21] border border-[#E4DDD3]">
                    {cert.category.toUpperCase()}
                  </span>
                  <span className="font-mono text-[10px] text-[#2E5A36] font-bold">RÉFÉRENTIEL</span>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-[#221510] group-hover:text-[#4A2C21] transition-colors">
                    {cert.name}
                  </h3>
                  <span className="text-[11px] font-mono text-[#57534E] block mt-0.5">
                    {cert.organization}
                  </span>
                </div>

                <p className="font-body text-xs text-[#4f4541] leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E4DDD3]/60 space-y-1.5 text-[10px] font-mono">
                <div className="text-[#57534E]">
                  Norme : <strong className="text-[#221510]">{cert.code}</strong>
                </div>
                <div className="bg-[#FAF7F2] p-2 rounded-[4px] border border-[#E4DDD3]/50 text-[#4A2C21] font-sans italic text-[11px]">
                  « {cert.authorizedClaim} »
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Grille des Contrôles Analytiques Exigés */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4DDD3] pb-4">
          <div>
            <span className="font-mono text-xs text-[#7A561C] uppercase tracking-wider font-bold">
              PARAMÈTRES ANALYTIQUES DE CONTRÔLE SUR LOTS
            </span>
            <h2 className="font-display text-2xl font-bold text-[#221510] mt-0.5">
              Critères Sanitaires & Physico-Chimiques Vérifiés
            </h2>
          </div>
          <p className="font-body text-xs text-[#57534E] max-w-sm">
            Contrôles réalisés par les laboratoires des unités partenaires ou organismes tiers accrédités avant expédition.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[720px]">
              <thead>
                <tr className="bg-[#F8F4EE] border-b border-[#E4DDD3] font-display text-[11px] uppercase tracking-wider text-[#4A2C21]">
                  <th className="py-3 px-4">Paramètre & Détection</th>
                  <th className="py-3 px-4">Méthode Normalisée</th>
                  <th className="py-3 px-4">Équipement de Mesure</th>
                  <th className="py-3 px-4">Norme Réglementaire UE</th>
                  <th className="py-3 px-4">Cible Qualité</th>
                  <th className="py-3 px-4 text-center">Référentiel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DDD3] font-mono text-xs">
                {LAB_ASSAY_PROTOCOLS.map((protocol, idx) => (
                  <tr key={idx} className={idx % 2 === 1 ? 'bg-[#FCFAF7]' : ''}>
                    <td className="py-3 px-4 font-sans font-bold text-[#221510]">
                      {protocol.parameter}
                    </td>
                    <td className="py-3 px-4 text-[#57534E]">
                      {protocol.standardMethod}
                    </td>
                    <td className="py-3 px-4 text-[#4A2C21] font-sans">
                      {protocol.detectionEquipment}
                    </td>
                    <td className="py-3 px-4 text-[#57534E]">
                      {protocol.europeanRegulationLimit}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#2E5A36]">
                      {protocol.internalFactoryThreshold}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#2E5A36]/10 text-[#2E5A36] text-[10px] font-bold border border-[#2E5A36]/20">
                        ISO 17025
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Vérification Documentaire Avant Expédition */}
      <section className="bg-[#221510] text-[#F8F4EE] rounded-[8px] border border-[#4A2C21] p-8 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#4A2C21]/80 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#C29958] uppercase">
              <span className="bg-[#4A2C21] px-1.5 py-0.5 rounded-[3px] text-[10px] text-[#C29958] font-bold border border-[#C29958]/30">
                QA · CONTRÔLE NÉGOCE
              </span>
              <span>VALIDATION DOCUMENTAIRE DES LOTS</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#FFFFFF]">
              Vérification Avant Mise à Disposition des Lots
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#E4DDD3]/85 max-w-2xl leading-relaxed">
              LEB-TIC SARL coordonne la vérification des fiches techniques (TDS), des certificats d'analyse (CoA) et des justificatifs de conformité fournis par nos partenaires industriels avant expédition.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCoa}
              className="min-h-[44px] px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors cursor-pointer"
            >
              Consulter un Modèle de CoA
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-body">
          <div className="space-y-1">
            <span className="font-display font-bold text-xs uppercase text-[#C29958]">1. Spécification Cahier des Charges</span>
            <p className="text-[#E4DDD3]/80 leading-relaxed">
              Validation préalable des paramètres MG, pH/FFA, granulométrie et emballage avec l'acheteur avant confirmation du lot.
            </p>
          </div>
          <div className="space-y-1">
            <span className="font-display font-bold text-xs uppercase text-[#C29958]">2. Échantillonnage d'Évaluation</span>
            <p className="text-[#E4DDD3]/80 leading-relaxed">
              Mise à disposition d'échantillons techniques pour validation en laboratoire ou ligne d'essai par l'acheteur.
            </p>
          </div>
          <div className="space-y-1">
            <span className="font-display font-bold text-xs uppercase text-[#C29958]">3. Dossier Export Complet</span>
            <p className="text-[#E4DDD3]/80 leading-relaxed">
              Transmission du CoA du lot, de la fiche technique TDS et des pièces de provenance requises pour le dédouanement.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
