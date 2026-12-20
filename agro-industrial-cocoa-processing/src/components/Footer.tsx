import React from 'react';

interface FooterProps {
  onNavigate: (view: string, productId?: string, options?: { contactType?: string }) => void;
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenTerms,
  onOpenPrivacy,
}) => {
  return (
    <footer className="bg-[#221510] text-[#F8F4EE] border-t border-[#4A2C21] mt-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-14 border-b border-[#4A2C21]/60">
          {/* Col 1: Identité LEB-TIC */}
          <div className="md:col-span-1 space-y-4">
            <div className="inline-flex items-center bg-[#FAF7F2] px-3 py-1.5 rounded-[6px]">
              <img
                src="/images/logo-lebtic.png"
                alt="Logo LEB-TIC"
                width={520}
                height={296}
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="font-body text-xs text-[#E4DDD3]/85 leading-relaxed">
              Entreprise ivoirienne bi-pôle opérant dans le négoce, l'approvisionnement et la distribution de produits dérivés du cacao (avec une orientation vers la transformation industrielle à moyen terme) ainsi que dans les technologies de l'information et de la communication.
            </p>
            <div className="pt-2 text-[11px] font-mono text-[#C29958] space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-[#4A2C21] px-1.5 py-0.5 rounded-[3px] border border-[#C29958]/30 font-bold shrink-0">
                  SIÈGE
                </span>
                <span>République de Côte d'Ivoire</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-[#4A2C21] px-1.5 py-0.5 rounded-[3px] border border-[#C29958]/30 font-bold shrink-0">
                  PÔLES
                </span>
                <span>Agro-industrie & TIC B2B</span>
              </div>
            </div>
          </div>

          {/* Col 2: Pôle Agro-industrie */}
          <div className="space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#C29958]">
              Agro-industrie (Cacao)
            </h4>
            <ul className="space-y-0 text-xs text-[#E4DDD3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('agro-industrie')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Catalogue complet des dérivés (9)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('produit', 'beurre-cacao-naturel-alimentaire')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Beurre de cacao (Alimentaire & Cosmétique)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('produit', 'masse-cacao-alimentaire')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Masse de cacao pure & tourteaux
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('produit', 'poudre-cacao-naturelle-alimentaire')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Poudres naturelles & alcalinisées
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('qualite')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Exigences Qualité & Normes partenaires
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Pôle Technologies */}
          <div className="space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#C29958]">
              Technologies (TIC)
            </h4>
            <ul className="space-y-0 text-xs text-[#E4DDD3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('technologies')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Conseil & Stratégie numérique
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('technologies')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Ingénierie informatique & Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('technologies')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Infrastructures technologiques
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('technologies')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Cybersécurité & Protection des données
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Entreprise & Anti-usurpation */}
          <div className="space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#C29958]">
              Entreprise & Portail B2B
            </h4>
            <ul className="space-y-0 text-xs text-[#E4DDD3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('a-propos')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  À propos de LEB-TIC
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('partenariats')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Partenariats & Réseau industriel
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('actualites')}
                  className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                >
                  Actualités & Veille sectorielle
                </button>
              </li>
            </ul>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full min-h-[44px] py-3 px-3 text-xs font-display font-semibold uppercase tracking-wider bg-[#4A2C21] text-[#F8F4EE] border border-[#C29958]/40 rounded-[6px] hover:bg-[#C29958] hover:text-[#221510] transition-colors cursor-pointer"
              >
                Portail Contact, Devis & Suivi
              </button>
            </div>

            <p className="text-[11px] font-body text-[#E4DDD3]/75 leading-relaxed pt-1 border-t border-[#4A2C21]/60">
              Vérification commerciale : toute offre officielle LEB-TIC est confirmée exclusivement via nos canaux directs enregistrés.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#E4DDD3]/85 gap-4">
          <p>© 2026 LEB-TIC (Côte d'Ivoire). Tous droits réservés.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:gap-5">
            <button
              type="button"
              onClick={() => onNavigate('a-propos')}
              className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              À propos
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={onOpenTerms}
              className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Conditions Générales B2B
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="min-h-[44px] inline-flex items-center hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Politique de Confidentialité
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
