import React, { useState } from 'react';
import { INDUSTRIAL_PIPELINE_6_STEPS, PROCESSING_BATCHES_DATA } from '../../data/pipelineData';
import { ProcessingBatch } from '../../types';
import { FileSpreadsheet, MapPin } from 'lucide-react';

interface SavoirFaireViewProps {
  onOpenCoaForBatch: (batch: ProcessingBatch) => void;
  onNavigate: (view: string, productId?: string, options?: { contactType?: string }) => void;
}

const UNIT_CODES: Record<string, string> = {
  '01': 'REC-01',
  '02': 'TOR-02',
  '03': 'MOY-03',
  '04': 'PRS-04',
  '05': 'ALC-05',
  '06': 'EMB-06',
};

const SHORT_STEP_TITLES: Record<string, string> = {
  '01': 'Réception Fèves',
  '02': 'Torréfaction',
  '03': 'Broyage & Affinage',
  '04': 'Pressage',
  '05': 'Alcalinisation',
  '06': 'Conditionnement',
};

const STEP_FLOW_SPECS: Record<string, { input: string; output: string; ccp: string }> = {
  '01': {
    input: 'Fèves brutes triées (humidité < 7.5%, documentation origine)',
    output: 'Fèves calibrées, dépoussiérées et épierrées',
    ccp: 'Séparation magnétique, impuretés maîtrisées, contrôle grade export',
  },
  '02': {
    input: 'Fèves calibrées et dépoussiérées',
    output: 'Éclats de cacao (nibs) torréfiés, coques séparées',
    ccp: 'Profil thermique maîtrisé, maîtrise de l’humidité résiduelle',
  },
  '03': {
    input: 'Éclats torréfiés (nibs)',
    output: 'Masse de cacao pure affinée (liqueur 52-54% MG)',
    ccp: 'Finesse < 20 µm, contrôle viscosité et tamisage de sécurité',
  },
  '04': {
    input: 'Masse de cacao pure tempérée',
    output: 'Beurre de pression PPP + Galettes de tourteaux',
    ccp: 'Pressage mécanique, teneur MG tourteau 10-12% ou 20-22%, filtration',
  },
  '05': {
    input: 'Tourteaux concassés + Solution alcalinisante alimentaire',
    output: 'Poudres de cacao micronisées (Naturelles & Alcalinisées)',
    ccp: 'Granulométrie < 75 µm, contrôle pH (5.2 à 8.4) et teinte',
  },
  '06': {
    input: 'Beurres, poudres micronisées et masses en sortie de ligne',
    output: 'Cartons 25 kg liner PE, sacs kraft étanches, fûts 190 kg, vrac',
    ccp: 'Détection métaux, étiquetage traçable et scellé expédition',
  },
};

export const SavoirFaireView: React.FC<SavoirFaireViewProps> = ({
  onOpenCoaForBatch,
  onNavigate,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState(2);
  const [selectedLotCode, setSelectedLotCode] = useState<string>(PROCESSING_BATCHES_DATA[0].lotCode);

  const activeStep = INDUSTRIAL_PIPELINE_6_STEPS[activeStepIndex];
  const selectedBatch =
    PROCESSING_BATCHES_DATA.find((b) => b.lotCode === selectedLotCode) || PROCESSING_BATCHES_DATA[0];
  const activeFlowSpec = STEP_FLOW_SPECS[activeStep.stepNumber] || {
    input: 'Matière première',
    output: 'Dérivé de cacao',
    ccp: activeStep.checkpoint,
  };

  return (
    <div className="space-y-14">
      {/* 1. Header */}
      <div className="border-b border-[#E4DDD3] pb-5 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#7A561C] uppercase tracking-wider font-bold">
          <span>PÔLE AGRO-INDUSTRIE · STANDARDS TECHNIQUES PARTENAIRES</span>
          <span>·</span>
          <span>CONFORMITÉ EUDR & TRAJECTOIRE INDUSTRIELLE</span>
        </div>

        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#221510]">
            Chaîne de Valeur & Exigences Techniques Cacao
          </h1>
          <p className="font-body text-xs sm:text-sm text-[#4f4541] max-w-3xl mt-1 leading-relaxed">
            Référentiel des 6 étapes de transformation suivies auprès de notre réseau de fournisseurs et partenaires industriels, en préparation de notre orientation vers la transformation industrielle à moyen terme.
          </p>
        </div>
      </div>

      {/* 2. Les 6 Étapes du Référentiel Partenaires */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E4DDD3]/60 pb-3">
          <div>
            <span className="font-mono text-xs text-[#7A561C] uppercase tracking-wider font-bold">
              CAHIER DES CHARGES DES PARTENAIRES INDUSTRIELS
            </span>
            <h2 className="font-display text-2xl font-bold text-[#221510] mt-0.5">
              Les 6 Étapes de Transformation Suivies
            </h2>
          </div>
          <span className="text-xs text-[#57534E]">
            Sélectionnez une étape pour consulter les flux et points de contrôle exigés
          </span>
        </div>

        <div className="border border-[#E4DDD3] rounded-lg bg-white overflow-hidden overflow-x-auto">
          <div className="divide-x divide-[#E4DDD3] grid grid-cols-6 min-w-[680px] lg:min-w-0">
            {INDUSTRIAL_PIPELINE_6_STEPS.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              const unitCode = step.unitCode || UNIT_CODES[step.stepNumber] || `UN-0${idx + 1}`;
              const shortTitle = SHORT_STEP_TITLES[step.stepNumber] || step.title;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`min-h-[44px] p-3 sm:p-3.5 text-left transition-colors cursor-pointer flex flex-col justify-between border-t-2 relative ${
                    isActive
                      ? 'bg-[#FAF7F2] border-[#C29958]'
                      : 'bg-white border-transparent hover:bg-[#FAF7F2]/60'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`font-mono text-xs ${isActive ? 'text-[#7A561C] font-bold' : 'text-[#57534E]'}`}>
                      {step.stepNumber} · {unitCode}
                    </span>
                  </div>
                  <div className="mt-2.5">
                    <span className={`font-display text-xs sm:text-sm block whitespace-nowrap ${isActive ? 'text-[#1C1917] font-semibold' : 'text-[#221510]'}`}>
                      {shortTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E4DDD3]">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#7A561C] font-bold">
                <span>{activeStep.stepNumber} · {activeStep.unitCode || UNIT_CODES[activeStep.stepNumber]}</span>
                <span className="text-[#5D5753]">·</span>
                <span className="uppercase text-[#57534E] font-normal">{activeStep.english}</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#221510] mt-0.5">
                {activeStep.title}
              </h3>
            </div>

            <div className="flex items-center gap-3 shrink-0 font-mono text-xs">
              <div className="px-3.5 py-2 bg-[#FAF7F2] rounded-[6px] border border-[#E4DDD3]">
                <span className="text-[#57534E] block text-[10px] font-sans">PLAGE THERMIQUE TYPE</span>
                <strong className="text-[#221510] text-xs font-bold">{activeStep.temperature}</strong>
              </div>
            </div>
          </div>

          <div className="border border-[#E4DDD3] rounded-[6px] overflow-hidden bg-[#FAF7F2]">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4DDD3] text-xs">
              <div className="p-3.5 space-y-1">
                <span className="font-mono text-[10px] text-[#57534E] uppercase font-bold tracking-wider block">
                  Matière entrante (Input)
                </span>
                <p className="font-body text-[#221510] text-xs leading-snug">
                  {activeFlowSpec.input}
                </p>
              </div>

              <div className="p-3.5 space-y-1">
                <span className="font-mono text-[10px] text-[#57534E] uppercase font-bold tracking-wider block">
                  Sortie d'étape (Output)
                </span>
                <p className="font-body text-[#221510] text-xs leading-snug">
                  {activeFlowSpec.output}
                </p>
              </div>

              <div className="p-3.5 space-y-1">
                <span className="font-mono text-[10px] text-[#57534E] uppercase font-bold tracking-wider block">
                  Point de contrôle critique (CCP)
                </span>
                <p className="font-mono text-[#221510] text-xs leading-snug font-medium">
                  {activeFlowSpec.ccp}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bloc EUDR & Diligence Raisonnée (sans chiffres fictifs) */}
      <section className="bg-[#FAF7F2] rounded-[8px] border border-[#E4DDD3] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E4DDD3]">
          <div>
            <span className="font-mono text-xs text-[#7A561C] uppercase font-bold tracking-wider block">
              DILIGENCE RAISONNÉE EUROPÉENNE · RÈGLEMENT UE 2023/1115
            </span>
            <h2 className="font-display text-2xl font-bold text-[#221510] mt-0.5">
              Traçabilité & Exigences Documentaires Sourcing
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact', undefined, { contactType: 'quote' })}
            className="min-h-[44px] px-4 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors cursor-pointer self-start sm:self-auto border border-[#b08745]"
          >
            Demander les pièces de conformité
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-body">
          <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E4DDD3] space-y-1.5">
            <span className="font-mono text-xs font-bold text-[#7A561C]">01 · GÉOLOCALISATION</span>
            <h3 className="font-display text-sm font-bold text-[#221510]">Données Polygonales Partenaires</h3>
            <p className="text-xs text-[#4f4541] leading-relaxed">
              Collecte des informations de provenance et coordonnées parcellaires transmises par les fournisseurs et partenaires sur les lots éligibles export UE.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E4DDD3] space-y-1.5">
            <span className="font-mono text-xs font-bold text-[#2E5A36]">02 · CONFORMITÉ LOT</span>
            <h3 className="font-display text-sm font-bold text-[#221510]">Certificats d'Analyse (CoA)</h3>
            <p className="text-xs text-[#4f4541] leading-relaxed">
              Vérification des paramètres physico-chimiques, métaux lourds (cadmium UE 488/2014) et microbiologie avant toute expédition commerciale.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E4DDD3] space-y-1.5">
            <span className="font-mono text-xs font-bold text-[#1E3A5F]">03 · CAP MOYEN TERME</span>
            <h3 className="font-display text-sm font-bold text-[#221510]">Vers la Transformation Locale</h3>
            <p className="text-xs text-[#4f4541] leading-relaxed">
              Structuration de notre réseau d'approvisionnement et montée en compétence industrielle en vue de l'intégration de capacités de transformation à moyen terme.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Exemple de Fiche de Contrôle de Lot (Modèle démonstratif) */}
      <section className="space-y-6">
        <div className="border-b border-[#E4DDD3] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#7A561C] uppercase tracking-wider font-bold">
              MODÈLE DE SUIVI DOCUMENTAIRE PAR LOT
            </span>
            <h2 className="font-display text-2xl font-bold text-[#221510] mt-0.5">
              Format Type de Contrôle Analytique
            </h2>
          </div>
          <p className="font-body text-xs text-[#57534E] max-w-sm">
            Exemple illustratif des paramètres vérifiés avec nos partenaires sur chaque lot commercialisé.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PROCESSING_BATCHES_DATA.map((batch) => {
            const isSelected = batch.lotCode === selectedLotCode;
            return (
              <button
                key={batch.lotCode}
                type="button"
                onClick={() => setSelectedLotCode(batch.lotCode)}
                className={`min-h-[44px] p-3.5 text-left rounded-[6px] border transition-colors cursor-pointer flex flex-col justify-between space-y-2.5 ${
                  isSelected
                    ? 'bg-[#FFFFFF] border-[#7A561C]'
                    : 'bg-[#FFFFFF] border-[#E4DDD3] hover:border-[#7A561C] hover:bg-[#FAF7F2]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#221510]">{batch.lotCode}</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-[4px] font-bold border bg-[#2E5A36]/10 text-[#2E5A36] border-[#2E5A36]/30">
                      MODÈLE COA
                    </span>
                  </div>
                  <span className="text-[11px] font-display font-semibold text-[#4A2C21] block mt-1 truncate">
                    {batch.originCountry}
                  </span>
                </div>

                <div className="font-mono text-[10px] text-[#57534E] border-t border-[#E4DDD3]/60 pt-2 flex justify-between">
                  <span>Fermentation: <strong className="text-[#221510]">{batch.fermentationScore}/100</strong></span>
                  <span>Cd: <strong className="text-[#221510]">{batch.cadmiumPpm} ppm</strong></span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#E4DDD3]">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#7A561C] font-bold">
                <MapPin className="w-3.5 h-3.5 text-[#7A561C]" />
                <span>MODÈLE LOT {selectedBatch.lotCode} · {selectedBatch.originCountry}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#221510] mt-0.5">
                Spécimen de dossier partenaire ({selectedBatch.cooperative})
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onOpenCoaForBatch(selectedBatch)}
              className="min-h-[44px] px-4 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors inline-flex items-center gap-2 cursor-pointer border border-[#b08745] self-start sm:self-auto"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Voir le spécimen CoA</span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4DDD3] bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] font-mono text-xs">
            <div className="p-3">
              <span className="text-[10px] text-[#57534E] uppercase block font-sans">Fermentation</span>
              <strong className="text-sm font-bold text-[#221510] block mt-0.5">{selectedBatch.fermentationScore} / 100</strong>
              <span className="text-[10px] text-[#57534E] block font-sans">Grade export I</span>
            </div>
            <div className="p-3">
              <span className="text-[10px] text-[#57534E] uppercase block font-sans">Cadmium (ICP-MS)</span>
              <strong className="text-sm font-bold text-[#2E5A36] block mt-0.5">{selectedBatch.cadmiumPpm} mg/kg</strong>
              <span className="text-[10px] text-[#57534E] block font-sans">&lt; Seuil UE</span>
            </div>
            <div className="p-3">
              <span className="text-[10px] text-[#57534E] uppercase block font-sans">Calibre</span>
              <strong className="text-sm font-bold text-[#221510] block mt-0.5">{selectedBatch.beanCountPer100g} fèves / 100g</strong>
              <span className="text-[10px] text-[#57534E] block font-sans">Humidité &lt; 7.5%</span>
            </div>
            <div className="p-3">
              <span className="text-[10px] text-[#57534E] uppercase block font-sans">Référentiel Partenaire</span>
              <strong className="text-xs font-bold text-[#221510] block mt-0.5 truncate">{selectedBatch.fsscSeal}</strong>
              <span className="text-[10px] text-[#2E5A36] block font-sans font-bold">Spécimen</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
