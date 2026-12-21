import React from 'react';
import { CocoaProduct } from '../../types';
import { COCOA_PRODUCTS } from '../../data/products';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { ProductCard } from '../ProductCard';

interface HomeViewProps {
  onNavigate: (view: string, productId?: string, options?: { contactType?: string }) => void;
  onOpenSpecs: (product: CocoaProduct) => void;
  onToggleRfq: (product: CocoaProduct) => void;
  selectedRfqProductIds: string[];
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onToggleRfq,
  selectedRfqProductIds,
}) => {
  // 3 références phares : 1 Beurre, 1 Poudre, 1 Masse
  const featuredProducts = [
    COCOA_PRODUCTS.find((p) => p.id === 'beurre-cacao-naturel-alimentaire'),
    COCOA_PRODUCTS.find((p) => p.id === 'poudre-cacao-naturelle-alimentaire'),
    COCOA_PRODUCTS.find((p) => p.id === 'masse-cacao-alimentaire'),
  ].filter((p): p is CocoaProduct => Boolean(p));

  return (
    <div className="space-y-20">
      {/* 1. Hero Bi-Pôle LEB-TIC */}
      <section className="relative overflow-hidden text-[#F8F4EE] rounded-[8px] border border-[#4A2C21] p-6 sm:p-10 lg:p-14 bg-[#140C08]">
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <img
            src="/images/hero-bg.jpg"
            alt="Produits dérivés du cacao : fèves, beurre, masse et poudre"
            className="w-full h-full object-cover object-right"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#140C08] via-[#140C08]/88 to-[#140C08]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140C08]/95 via-transparent to-[#140C08]/45" />
        </div>

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#221510]/90 backdrop-blur-sm border border-[#4A2C21] rounded-[4px] text-xs font-mono text-[#C29958] uppercase tracking-wider">
            <span>LEB-TIC · Entreprise Ivoirienne · Agro-industrie & Technologies</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#FFFFFF] leading-[1.12]">
            Négoce de dérivés de produits agricoles et solutions technologiques pour les entreprises
          </h1>

          <p className="font-body text-base sm:text-lg text-[#E4DDD3]/95 leading-relaxed max-w-3xl">
            LEB-TIC approvisionne les marchés locaux et internationaux en beurre, masse et poudre de cacao via son réseau de partenaires industriels, tout en accompagnant les organisations dans leurs projets informatiques, infrastructures et cybersécurité.
          </p>

          <div className="pt-2 space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('agro-industrie')}
                className="min-h-[44px] px-6 py-3.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer border border-[#b08745]"
              >
                <span>Découvrir le pôle Agro-industrie</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('technologies')}
                className="min-h-[44px] px-6 py-3.5 text-xs font-display font-semibold uppercase tracking-wider text-[#F8F4EE] bg-[#0F172A]/90 border border-[#64748B] rounded-[6px] hover:bg-[#1E3A5F] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explorer le pôle Technologies</span>
                <ArrowRight className="w-4 h-4 text-[#C29958]" />
              </button>
            </div>

            {/* Ligne de réassurance factuelle sous les CTA */}
            <div className="pt-1 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono text-[#E4DDD3]/85">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C29958] shrink-0" />
                <span>Négoce & distribution cacao (Beurre · Masse · Poudre)</span>
              </span>
              <span className="text-[#C29958]/50 hidden sm:inline">·</span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C29958] shrink-0" />
                <span>Conseil IT, infrastructures & cybersécurité</span>
              </span>
              <span className="text-[#C29958]/50 hidden sm:inline">·</span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C29958] shrink-0" />
                <span>Vision transformation industrielle à moyen terme</span>
              </span>
            </div>
          </div>
        </div>

        {/* Bande de 4 repères structurels véridiques (zéro chiffre inventé) */}
        <div className="relative z-10 mt-12 pt-8 border-t border-[#4A2C21]/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="font-mono text-sm font-bold text-[#C29958] uppercase">
              Pôle 01 · Agro-industrie
            </div>
            <div className="font-display text-xs text-[#F8F4EE] mt-1">
              Beurre, masse et poudre de cacao
            </div>
          </div>

          <div>
            <div className="font-mono text-sm font-bold text-[#C29958] uppercase">
              Modèle Opérationnel
            </div>
            <div className="font-display text-xs text-[#F8F4EE] mt-1">
              Sourcing & partenaires industriels certifiés
            </div>
          </div>

          <div>
            <div className="font-mono text-sm font-bold text-[#C29958] uppercase">
              Cap Moyen Terme
            </div>
            <div className="font-display text-xs text-[#F8F4EE] mt-1">
              Développement vers la transformation industrielle
            </div>
          </div>

          <div>
            <div className="font-mono text-sm font-bold text-[#C29958] uppercase">
              Pôle 02 · Technologies
            </div>
            <div className="font-display text-xs text-[#F8F4EE] mt-1">
              Conseil IT, ingénierie, réseaux & cybersécurité
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nos Deux Pôles Stratégiques (Hub & Spoke) */}
      <section className="space-y-8">
        <div className="border-b border-[#E4DDD3] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#7A561C] uppercase tracking-wider font-bold">
              ACTIVITÉS STRATÉGIQUES · LEB-TIC
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#221510] mt-1">
              Deux Pôles Complémentaires au Service des Marchés
            </h2>
          </div>
          <p className="font-body text-xs text-[#57534E] max-w-md">
            Création de valeur sur les marchés africains et internationaux par la maîtrise des approvisionnements cacao et de l'ingénierie numérique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pôle 1 : Agro-industrie */}
          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 sm:p-8 space-y-5 hover:border-[#7A561C] transition-colors flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E4DDD3]/70 pb-3">
                <span className="font-mono text-xs font-bold text-[#7A561C] bg-[#FAF7F2] border border-[#E4DDD3] px-2.5 py-1 rounded-[4px]">
                  PÔLE 01 · AGRO-INDUSTRIE
                </span>
                <span className="font-mono text-[11px] text-[#57534E]">NÉGOCE & DISTRIBUTION</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#221510]">
                Approvisionnement & Négoce de Dérivés de Produits Agricoles
              </h3>
              <p className="font-body text-sm text-[#4f4541] leading-relaxed">
                Approvisionnement, achat-vente, commercialisation et distribution de beurre de cacao, masse de cacao et poudre de cacao via notre réseau de fournisseurs et partenaires industriels, avec une orientation vers la transformation industrielle à moyen terme.
              </p>
              <ul className="space-y-1.5 text-xs text-[#221510] pt-2 border-t border-[#E4DDD3]/60">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A36] shrink-0" />
                  <span>Beurres de cacao (alimentaires & cosmétiques)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A36] shrink-0" />
                  <span>Poudres de cacao naturelles & alcalinisées</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5A36] shrink-0" />
                  <span>Masses de cacao pures & tourteaux de cacao</span>
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('agro-industrie')}
                className="min-h-[44px] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] hover:bg-[#b08745] border border-[#b08745] rounded-[6px] inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Accéder au catalogue cacao</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Pôle 2 : Technologies */}
          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 sm:p-8 space-y-5 hover:border-[#1E3A5F] transition-colors flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E4DDD3]/70 pb-3">
                <span className="font-mono text-xs font-bold text-[#1E3A5F] bg-[#F4F7FA] border border-[#CBD5E1] px-2.5 py-1 rounded-[4px]">
                  PÔLE 02 · TECHNOLOGIES
                </span>
                <span className="font-mono text-[11px] text-[#57534E]">CONSEIL & INGÉNIERIE TIC</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                Solutions Informatiques, Infrastructures & Cybersécurité
              </h3>
              <p className="font-body text-sm text-[#4f4541] leading-relaxed">
                Accompagnement des organisations dans leurs projets informatiques et numériques : conseil stratégique, ingénierie informatique, déploiement d'infrastructures technologiques, cybersécurité et développement de solutions sur mesure.
              </p>
              <ul className="space-y-1.5 text-xs text-[#0F172A] pt-2 border-t border-[#E4DDD3]/60">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" />
                  <span>Conseil SI & Développement logiciel métier</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" />
                  <span>Infrastructures réseaux, systèmes & continuité d'activité</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" />
                  <span>Cybersécurité applicative et protection des données</span>
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('technologies')}
                className="min-h-[44px] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#FFFFFF] bg-[#1E3A5F] hover:bg-[#0F172A] border border-[#1E3A5F] rounded-[6px] inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Découvrir nos services TIC</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Aperçu du Catalogue Cacao (3 références représentatives) */}
      <section className="space-y-6">
        <div className="border-b border-[#E4DDD3] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#7A561C] uppercase tracking-wider font-bold">
              APERÇU DU CATALOGUE AGRO-INDUSTRIEL
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#221510] mt-1">
              Dérivés de Cacao Commercialisés
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('agro-industrie')}
            className="min-h-[44px] text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#FFFFFF] border border-[#E4DDD3] hover:border-[#7A561C] px-4 py-2.5 rounded-[6px] transition-colors inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <span>Voir les 9 dérivés du catalogue</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#7A561C]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={(productId) => onNavigate('produit', productId)}
              onToggleRfq={onToggleRfq}
              isAddedToRfq={selectedRfqProductIds.includes(product.id)}
            />
          ))}
        </div>
      </section>

      {/* 4. Partenariats & Contact */}
      <section className="bg-[#FAF7F2] border border-[#E4DDD3] rounded-[8px] p-6 sm:p-10 text-center space-y-6">
        <div className="max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center justify-center font-mono text-xs font-bold text-[#C29958] bg-[#221510] px-3.5 py-1.5 rounded-[4px] border border-[#4A2C21] tracking-wider mb-1">
            PARTENARIATS & APPELS D'OFFRES B2B
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#221510]">
            Construisons des Partenariats Durables en Côte d'Ivoire et à l'International
          </h2>
          <p className="font-body text-xs sm:text-sm text-[#4f4541] leading-relaxed">
            Que vous recherchiez un approvisionnement fiable en dérivés du cacao, un partenaire technique informatique ou une collaboration stratégique, notre équipe traite votre demande sur notre portail dédié.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="min-h-[44px] px-6 py-3 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors cursor-pointer border border-[#b08745]"
          >
            Déposer une demande ou cotation
          </button>
          <button
            type="button"
            onClick={() => onNavigate('partenariats')}
            className="min-h-[44px] px-6 py-3 text-xs font-display font-semibold uppercase tracking-wider text-[#221510] bg-[#FFFFFF] border border-[#E4DDD3] rounded-[6px] hover:bg-[#F8F4EE] transition-colors cursor-pointer"
          >
            Découvrir nos axes de partenariat
          </button>
        </div>
      </section>
    </div>
  );
};
