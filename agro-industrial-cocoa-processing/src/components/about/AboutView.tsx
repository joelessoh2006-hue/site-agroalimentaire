import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (view: string, productId?: string, options?: { contactType?: string }) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-14">
      {/* 1. En-tête institutionnel */}
      <div className="border-b border-[#E4DDD3] pb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#7A561C] uppercase tracking-wider font-bold">
          <span>IDENTITÉ CORPORATIVE</span>
          <span>·</span>
          <span>CÔTE D'IVOIRE & MARCHÉS INTERNATIONAUX</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#221510]">
          À propos de LEB-TIC SARL
        </h1>
        <p className="font-body text-sm sm:text-base text-[#4f4541] max-w-3xl leading-relaxed">
          <strong>LEB-TIC SARL</strong> est une entreprise ivoirienne dont l'activité s'articule autour de deux secteurs stratégiques complémentaires : le négoce et la commercialisation de produits dérivés du cacao, ainsi que les technologies de l'information et de la communication.
        </p>
      </div>

      {/* 2. Les 2 Pôles Stratégiques */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pôle Agro-industrie */}
        <article className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 sm:p-8 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E4DDD3] pb-3">
              <span className="font-mono text-xs font-bold text-[#7A561C] bg-[#FAF7F2] border border-[#E4DDD3] px-2.5 py-1 rounded-[4px]">
                PÔLE 01 · AGRO-INDUSTRIE
              </span>
              <span className="font-mono text-[11px] text-[#57534E]">CACAO & DÉRIVÉS</span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#221510]">
              Négoce, Approvisionnement & Distribution de Dérivés du Cacao
            </h2>

            <p className="font-body text-sm text-[#4f4541] leading-relaxed">
              Dans le secteur agro-industriel, LEB-TIC intervient dans l'approvisionnement, l'achat-vente, la commercialisation et la distribution de produits dérivés du cacao, notamment le <strong>beurre de cacao</strong>, la <strong>masse de cacao</strong> et la <strong>poudre de cacao</strong>.
            </p>

            <p className="font-body text-sm text-[#4f4541] leading-relaxed">
              L'entreprise s'appuie sur un réseau structuré de fournisseurs et de partenaires industriels qualifiés pour répondre aux exigences des marchés locaux et internationaux, avec une <strong>orientation vers la transformation industrielle à moyen terme</strong>.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E4DDD3]">
            <button
              type="button"
              onClick={() => onNavigate('agro-industrie')}
              className="min-h-[44px] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] hover:bg-[#b08745] border border-[#b08745] rounded-[6px] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Explorer le catalogue cacao</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* Pôle Technologies */}
        <article className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 sm:p-8 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E4DDD3] pb-3">
              <span className="font-mono text-xs font-bold text-[#1E3A5F] bg-[#F4F7FA] border border-[#CBD5E1] px-2.5 py-1 rounded-[4px]">
                PÔLE 02 · TECHNOLOGIES
              </span>
              <span className="font-mono text-[11px] text-[#57534E]">CONSEIL & INGÉNIERIE TIC</span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
              Conseil, Ingénierie Informatique, Infrastructures & Cybersécurité
            </h2>

            <p className="font-body text-sm text-[#4f4541] leading-relaxed">
              Dans le domaine technologique, LEB-TIC accompagne les organisations privées et publiques dans leurs projets informatiques et numériques de bout en bout.
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-[#1E293B]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                <span>Conseil stratégique et architecture des systèmes d'information</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                <span>Ingénierie informatique et développement de solutions adaptées aux métiers</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                <span>Déploiement d'infrastructures technologiques et cybersécurité opérationnelle</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E4DDD3]">
            <button
              type="button"
              onClick={() => onNavigate('technologies')}
              className="min-h-[44px] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#FFFFFF] bg-[#1E3A5F] hover:bg-[#0F172A] border border-[#1E3A5F] rounded-[6px] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Découvrir les services TIC</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </section>

      {/* 3. Trajectoire Agro-industrielle : Aujourd'hui -> Moyen Terme */}
      <section className="bg-[#FAF7F2] border border-[#E4DDD3] rounded-[8px] p-6 sm:p-8 space-y-6">
        <div className="border-b border-[#E4DDD3] pb-4">
          <span className="font-mono text-xs text-[#7A561C] uppercase tracking-wider font-bold">
            TRAJECTOIRE DE DÉVELOPPEMENT
          </span>
          <h2 className="font-display text-2xl font-bold text-[#221510] mt-1">
            De l'Approvisionnement Structuré vers la Transformation Industrielle
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-2.5">
            <span className="font-mono text-xs font-bold text-[#7A561C] uppercase">
              PHASE ACTUELLE · NÉGOCE & DISTRIBUTION B2B
            </span>
            <h3 className="font-display text-lg font-bold text-[#221510]">
              Approvisionnement, Achat-Vente & Commercialisation
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#4f4541] leading-relaxed">
              Sélection des lots auprès de fournisseurs et partenaires industriels qualifiés, vérification de la conformité documentaire (fiches techniques TDS, certificats d'analyse partenaires) et distribution vers les chocolatiers, industries agroalimentaires et acteurs cosmétiques locaux et internationaux.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-2.5">
            <span className="font-mono text-xs font-bold text-[#2E5A36] uppercase">
              CAP À MOYEN TERME · INTÉGRATION INDUSTRIELLE
            </span>
            <h3 className="font-display text-lg font-bold text-[#221510]">
              Orientation vers la Transformation Industrielle
            </h3>
            <p className="font-body text-xs sm:text-sm text-[#4f4541] leading-relaxed">
              Consolidation des débouchés commerciaux, structuration des partenariats techniques et montée en compétence sur les standards industriels en vue du passage progressif vers la transformation directe de produits dérivés du cacao.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Engagements de Gouvernance */}
      <section className="space-y-6">
        <div className="border-b border-[#E4DDD3] pb-4">
          <span className="font-mono text-xs text-[#7A561C] uppercase tracking-wider font-bold">
            VALEURS OPÉRATIONNELLES
          </span>
          <h2 className="font-display text-2xl font-bold text-[#221510] mt-1">
            Création de Valeur & Partenariats Durables
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-2">
            <span className="font-mono text-xs font-bold text-[#7A561C]">ENG · 01</span>
            <h3 className="font-display text-base font-bold text-[#221510]">Fiabilité d'Exécution</h3>
            <p className="font-body text-xs text-[#4f4541] leading-relaxed">
              Transparence sur la provenance des lots, les spécifications techniques annoncées et les délais d'exécution sur les marchés africains et internationaux.
            </p>
          </div>
          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-2">
            <span className="font-mono text-xs font-bold text-[#1E3A5F]">ENG · 02</span>
            <h3 className="font-display text-base font-bold text-[#221510]">Innovation & Sécurité TIC</h3>
            <p className="font-body text-xs text-[#4f4541] leading-relaxed">
              Approche rigoureuse en ingénierie logicielle et cybersécurité pour bâtir des solutions numériques fiables, résilientes et adaptées aux réalités locales.
            </p>
          </div>
          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-2">
            <span className="font-mono text-xs font-bold text-[#2E5A36]">ENG · 03</span>
            <h3 className="font-display text-base font-bold text-[#221510]">Partenariats Durables</h3>
            <p className="font-body text-xs text-[#4f4541] leading-relaxed">
              Relations de long terme avec les fournisseurs industriels, clients acheteurs et partenaires technologiques fondées sur des engagements clairs.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('partenariats')}
            className="min-h-[44px] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#FFFFFF] border border-[#E4DDD3] hover:border-[#7A561C] rounded-[6px] transition-colors cursor-pointer"
          >
            Voir nos modèles de partenariats
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="min-h-[44px] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] hover:bg-[#b08745] border border-[#b08745] rounded-[6px] transition-colors cursor-pointer"
          >
            Prendre contact avec LEB-TIC SARL
          </button>
        </div>
      </section>
    </div>
  );
};
