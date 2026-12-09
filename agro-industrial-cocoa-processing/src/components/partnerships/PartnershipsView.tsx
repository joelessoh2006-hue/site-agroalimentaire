import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface PartnershipsViewProps {
  onNavigate: (view: string, productId?: string, options?: { contactType?: string }) => void;
}

export const PartnershipsView: React.FC<PartnershipsViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-14">
      {/* 1. En-tête */}
      <div className="border-b border-[#E4DDD3] pb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#7A561C] uppercase tracking-wider font-bold">
          <span>ÉCOSYSTÈME & COLLABORATIONS B2B</span>
          <span>·</span>
          <span>MARCHÉS AFRICAINS & INTERNATIONAUX</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#221510]">
          Partenariats Stratégiques & Réseau Industriel
        </h1>
        <p className="font-body text-sm sm:text-base text-[#4f4541] max-w-3xl leading-relaxed">
          À travers ses deux pôles d'activité, <strong>LEB-TIC SARL</strong> développe des partenariats durables avec des fournisseurs industriels, acheteurs B2B, distributeurs et partenaires technologiques pour créer de la valeur sur les marchés locaux et internationaux.
        </p>
      </div>

      {/* 2. Les 3 Axes de Partenariat */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold text-[#7A561C] bg-[#FAF7F2] border border-[#E4DDD3] px-2.5 py-1 rounded-[4px] inline-block">
              AXE 01 · APPROVISIONNEMENT CACAO
            </span>
            <h2 className="font-display text-lg font-bold text-[#221510]">
              Fournisseurs & Partenaires Industriels
            </h2>
            <p className="font-body text-xs text-[#4f4541] leading-relaxed">
              Collaboration avec des unités de transformation, coopératives structurées et producteurs qualifiés pour l'approvisionnement fiable en beurre, masse et poudre de cacao, et la préparation de projets industriels à moyen terme.
            </p>
          </div>
          <ul className="space-y-1.5 pt-3 border-t border-[#E4DDD3]/70 text-xs text-[#221510]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A36] shrink-0 mt-0.5" />
              <span>Contrôle documentaire et spécifications physico-chimiques claires</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A36] shrink-0 mt-0.5" />
              <span>Synergies vers la transformation industrielle à moyen terme</span>
            </li>
          </ul>
        </article>

        <article className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold text-[#7A561C] bg-[#FAF7F2] border border-[#E4DDD3] px-2.5 py-1 rounded-[4px] inline-block">
              AXE 02 · COMMERCIALISATION & EXPORT
            </span>
            <h2 className="font-display text-lg font-bold text-[#221510]">
              Acheteurs Industriels & Distributeurs
            </h2>
            <p className="font-body text-xs text-[#4f4541] leading-relaxed">
              Partenariats commerciaux avec les chocolatiers, industries agroalimentaires, formulateurs cosmétiques et distributeurs en Afrique de l'Ouest et à l'international pour la fourniture régulière de dérivés de cacao.
            </p>
          </div>
          <ul className="space-y-1.5 pt-3 border-t border-[#E4DDD3]/70 text-xs text-[#221510]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A36] shrink-0 mt-0.5" />
              <span>Approvisionnement spot ou accords commerciaux suivis</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A36] shrink-0 mt-0.5" />
              <span>Envoi d'échantillons d'évaluation et fiches techniques TDS</span>
            </li>
          </ul>
        </article>

        <article className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold text-[#1E3A5F] bg-[#F4F7FA] border border-[#CBD5E1] px-2.5 py-1 rounded-[4px] inline-block">
              AXE 03 · ÉCOSYSTÈME TIC
            </span>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Partenaires Technologiques & Intégrateurs
            </h2>
            <p className="font-body text-xs text-[#4f4541] leading-relaxed">
              Alliances techniques avec des éditeurs, intégrateurs d'infrastructures et spécialistes cybersécurité pour délivrer des projets informatiques complets aux entreprises.
            </p>
          </div>
          <ul className="space-y-1.5 pt-3 border-t border-[#E4DDD3]/70 text-xs text-[#0F172A]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0 mt-0.5" />
              <span>Co-ingénierie logicielle et déploiement d'infrastructures</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0 mt-0.5" />
              <span>Mutualisation d'expertises cybersécurité et support</span>
            </li>
          </ul>
        </article>
      </section>

      {/* 3. Appel à l'action Partenariat */}
      <section className="bg-[#FAF7F2] border border-[#E4DDD3] rounded-[8px] p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="font-mono text-xs font-bold text-[#7A561C] uppercase tracking-wider block">
            RÉFÉRENCEMENT & PRISE DE CONTACT
          </span>
          <h2 className="font-display text-2xl font-bold text-[#221510]">
            Vous souhaitez devenir partenaire fournisseur, acheteur ou technologique ?
          </h2>
          <p className="font-body text-xs sm:text-sm text-[#4f4541] leading-relaxed">
            Présentez votre structure et votre proposition de collaboration via notre portail de contact dédié. Chaque dossier est examiné par l'équipe dirigeante de LEB-TIC SARL.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('contact', undefined, { contactType: 'partnership' })}
          className="min-h-[44px] px-6 py-3.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] hover:bg-[#b08745] border border-[#b08745] rounded-[6px] inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <span>Proposer un partenariat</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
