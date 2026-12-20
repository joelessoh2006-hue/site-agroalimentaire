import React from 'react';
import { Send } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string, productId?: string, options?: { contactType?: string }) => void;
  onOpenRfq: () => void;
  rfqItemsCount: number;
}

const NAV_ITEMS: Array<{ id: string; label: string; mobileLabel: string }> = [
  { id: 'home', label: 'Accueil', mobileLabel: 'Accueil' },
  { id: 'a-propos', label: 'À propos', mobileLabel: 'À propos' },
  { id: 'agro-industrie', label: 'Agro-industrie', mobileLabel: 'Agro-industrie' },
  { id: 'technologies', label: 'Technologies', mobileLabel: 'Technologies' },
  { id: 'partenariats', label: 'Partenariats', mobileLabel: 'Partenariats' },
  { id: 'actualites', label: 'Actualités', mobileLabel: 'Actualités' },
  { id: 'contact', label: 'Contact', mobileLabel: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenRfq,
  rfqItemsCount,
}) => {
  const isViewActive = (id: string) => {
    if (id === 'agro-industrie') {
      return (
        currentView === 'agro-industrie' ||
        currentView === 'catalogue' ||
        currentView === 'produit' ||
        currentView === 'savoir-faire' ||
        currentView === 'qualite'
      );
    }
    return currentView === id;
  };

  return (
    <header className="sticky top-0 z-50 bg-[#fdf9f3]/95 backdrop-blur-md border-b border-[#E4DDD3]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Zone 1: Identité LEB-TIC */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-left group cursor-pointer focus:outline-none min-h-[44px] flex items-center gap-2.5 shrink-0"
          aria-label="LEB-TIC — Retour à l'accueil"
        >
          <img
            src="/images/logo-lebtic.png"
            alt="Logo LEB-TIC"
            width={520}
            height={296}
            className="h-9 sm:h-11 w-auto object-contain"
          />
          <span className="hidden md:block text-[10px] font-mono text-[#7A561C] font-semibold tracking-widest uppercase border-l border-[#E4DDD3] pl-2.5 leading-tight">
            Agro-industrie
            <br />
            & Technologies
          </span>
        </button>

        {/* Zone 2: Navigation principale à 7 entrées */}
        <nav
          aria-label="Navigation principale"
          className="hidden xl:flex items-center gap-5 text-[12px] font-semibold text-[#4A2C21] tracking-wide"
        >
          {NAV_ITEMS.map((item) => {
            const active = isViewActive(item.id);
            const isTech = item.id === 'technologies';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`font-display uppercase tracking-wider transition-colors min-h-[44px] inline-flex items-center px-1 cursor-pointer whitespace-nowrap border-b-2 ${
                  active
                    ? isTech
                      ? 'text-[#1E3A5F] border-[#1E3A5F]'
                      : 'text-[#221510] border-[#7A561C]'
                    : 'border-transparent text-[#4A2C21] hover:text-[#221510]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Déclencheur Contact / Devis */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenRfq}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 sm:px-4 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors whitespace-nowrap cursor-pointer border border-[#b08745]"
          >
            <Send className="w-3.5 h-3.5 text-[#221510]" />
            <span>Contact / Devis</span>
            {rfqItemsCount > 0 && (
              <span className="font-mono text-[11px] font-bold bg-[#221510] text-[#F8F4EE] px-1.5 py-0.2 rounded-[4px]">
                {rfqItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Ruban mobile & tablette : les 7 entrées accessibles sans débordement global */}
      <nav
        aria-label="Navigation mobile"
        className="xl:hidden border-t border-[#E4DDD3] bg-[#F8F4EE] px-3 flex items-center overflow-x-auto gap-1 text-xs font-display uppercase tracking-wider"
      >
        {NAV_ITEMS.map((item) => {
          const active = isViewActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`shrink-0 whitespace-nowrap min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center ${
                active
                  ? item.id === 'technologies'
                    ? 'text-[#1E3A5F] font-bold underline'
                    : 'text-[#221510] font-bold underline'
                  : 'text-[#4A2C21]'
              }`}
            >
              {item.mobileLabel}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
