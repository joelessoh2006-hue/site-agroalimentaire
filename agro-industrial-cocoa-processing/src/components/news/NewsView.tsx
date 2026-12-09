import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface NewsViewProps {
  onNavigate: (view: string, productId?: string, options?: { contactType?: string }) => void;
}

interface SectorNote {
  id: string;
  pole: 'agro' | 'tic';
  tag: string;
  title: string;
  summary: string;
  points: string[];
  targetView: string;
}

const SECTOR_NOTES: SectorNote[] = [
  {
    id: 'eudr-tracabilite-cacao',
    pole: 'agro',
    tag: 'AGRO-INDUSTRIE · RÉGLEMENTATION',
    title: 'Règlement européen EUDR 2023/1115 : repères pratiques pour les acheteurs de dérivés du cacao',
    summary:
      "L'accès aux marchés européens impose désormais aux importateurs de beurre, masse et poudre de cacao une traçabilité vérifiable des fèves jusqu'aux parcelles de culture.",
    points: [
      'Collecte des coordonnées géographiques polygonales auprès des fournisseurs et coopératives partenaires',
      'Vérification documentaire de non-déforestation post-2020 avant mise sur le marché UE',
      'Archivage des preuves de diligence raisonnée (DDS) associées aux lots expédiés',
    ],
    targetView: 'agro-industrie',
  },
  {
    id: 'structuration-approvisionnement-cacao',
    pole: 'agro',
    tag: 'AGRO-INDUSTRIE · NÉGOCE B2B',
    title: 'Beurre, masse et poudre de cacao : sécuriser ses spécifications techniques à l’approvisionnement',
    summary:
      'Pour les chocolatiers, biscuiteries et formulateurs cosmétiques, la régularité des paramètres physico-chimiques conditionne la qualité du produit fini.',
    points: [
      'Définir les tolérances clés dès l’appel d’offres : taux de matière grasse, FFA, pH et finesse de tamisage',
      'Valider systématiquement un échantillon laboratoire avant engagement sur volume FCL ou contrat suivi',
      'S’appuyer sur un réseau de partenaires industriels audités pour sécuriser la continuité d’approvisionnement',
    ],
    targetView: 'agro-industrie',
  },
  {
    id: 'cybersecurite-infrastructures-entreprises',
    pole: 'tic',
    tag: 'TECHNOLOGIES · CYBERSÉCURITÉ',
    title: 'Infrastructures et cybersécurité : les priorités techniques pour sécuriser la croissance des entreprises',
    summary:
      'La digitalisation des flux commerciaux et opérationnels expose les organisations à des risques accrus nécessitant une architecture résiliente dès la conception.',
    points: [
      'Audit régulier des applications web, API et contrôles d’accès côté serveur',
      'Séparation des environnements de test et de production et durcissement des en-têtes de sécurité',
      'Planification de sauvegardes vérifiées et de scénarios de continuité d’activité',
    ],
    targetView: 'technologies',
  },
];

export const NewsView: React.FC<NewsViewProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<'all' | 'agro' | 'tic'>('all');

  const visibleNotes = SECTOR_NOTES.filter((item) =>
    filter === 'all' ? true : item.pole === filter
  );

  return (
    <div className="space-y-12">
      {/* 1. En-tête */}
      <div className="border-b border-[#E4DDD3] pb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#7A561C] uppercase tracking-wider font-bold">
          <span>ACTUALITÉS & REPÈRES SECTORIELS</span>
          <span>·</span>
          <span>LEB-TIC SARL</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#221510]">
              Actualités & Notes Sectorielles
            </h1>
            <p className="font-body text-sm text-[#4f4541] max-w-2xl mt-1">
              Analyses pratiques et repères métiers sur le négoce des dérivés du cacao, les exigences qualité export et l'ingénierie des systèmes d'information.
            </p>
          </div>

          {/* Filtres par pôle */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[44px] px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider rounded-[6px] border transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#221510] text-[#FFFFFF] border-[#221510]'
                  : 'bg-[#FFFFFF] text-[#221510] border-[#E4DDD3] hover:border-[#7A561C]'
              }`}
            >
              Tout afficher ({SECTOR_NOTES.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('agro')}
              className={`min-h-[44px] px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider rounded-[6px] border transition-colors cursor-pointer ${
                filter === 'agro'
                  ? 'bg-[#7A561C] text-[#FFFFFF] border-[#7A561C]'
                  : 'bg-[#FFFFFF] text-[#221510] border-[#E4DDD3] hover:border-[#7A561C]'
              }`}
            >
              Agro-industrie
            </button>
            <button
              type="button"
              onClick={() => setFilter('tic')}
              className={`min-h-[44px] px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider rounded-[6px] border transition-colors cursor-pointer ${
                filter === 'tic'
                  ? 'bg-[#1E3A5F] text-[#FFFFFF] border-[#1E3A5F]'
                  : 'bg-[#FFFFFF] text-[#0F172A] border-[#E4DDD3] hover:border-[#1E3A5F]'
              }`}
            >
              Technologies
            </button>
          </div>
        </div>
      </div>

      {/* 2. Cartes de veille */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleNotes.map((note) => {
          const isTech = note.pole === 'tic';
          return (
            <article
              key={note.id}
              className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[4px] border inline-block ${
                    isTech
                      ? 'text-[#1E3A5F] bg-[#F4F7FA] border-[#CBD5E1]'
                      : 'text-[#7A561C] bg-[#FAF7F2] border-[#E4DDD3]'
                  }`}
                >
                  {note.tag}
                </span>

                <h2 className="font-display text-lg font-bold text-[#221510] leading-snug">
                  {note.title}
                </h2>

                <p className="font-body text-xs text-[#4f4541] leading-relaxed">
                  {note.summary}
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-[#E4DDD3]/70 text-xs text-[#221510]">
                  {note.points.map((pt, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#E4DDD3]/70">
                <button
                  type="button"
                  onClick={() => onNavigate(note.targetView)}
                  className={`min-h-[44px] text-xs font-display font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer ${
                    isTech
                      ? 'text-[#1E3A5F] hover:text-[#0F172A]'
                      : 'text-[#7A561C] hover:text-[#221510]'
                  }`}
                >
                  <span>Explorer le pôle concerné</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* 3. Bandeau d'information officielle */}
      <section className="bg-[#FAF7F2] border border-[#E4DDD3] rounded-[8px] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="font-mono text-xs font-bold text-[#7A561C] uppercase">
            PUBLICATIONS OFFICIELLES LEB-TIC SARL
          </span>
          <p className="font-body text-xs sm:text-sm text-[#4f4541]">
            Les annonces institutionnelles, nouveaux partenariats industriels et étapes de notre feuille de route vers la transformation du cacao seront publiés ici au fil de leur déploiement.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="min-h-[44px] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#FFFFFF] border border-[#E4DDD3] hover:border-[#7A561C] rounded-[6px] transition-colors cursor-pointer shrink-0"
        >
          Contacter la rédaction / direction
        </button>
      </section>
    </div>
  );
};
