import React from 'react';

interface NotFoundViewProps {
  onNavigate: (view: string, productId?: string) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onNavigate }) => {
  return (
    <section className="py-16 md:py-24 max-w-3xl mx-auto text-center px-4">
      <div className="inline-block px-3 py-1 mb-6 text-xs font-mono uppercase tracking-widest text-[#C29958] bg-[#221510] rounded-[4px]">
        Code HTTP 404
      </div>

      <h1 className="text-3xl md:text-5xl font-title font-bold text-[#221510] mb-6 leading-tight">
        Page introuvable
      </h1>

      <p className="text-base md:text-lg text-[#57534E] mb-8 leading-relaxed max-w-xl mx-auto">
        La ressource demandée n'existe pas ou son adresse a été modifiée. Accédez directement au pôle Agro-industrie (dérivés du cacao) ou au pôle Technologies de LEB-TIC SARL.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => onNavigate('agro-industrie')}
          className="w-full sm:w-auto min-h-[44px] px-6 py-3.5 bg-[#C29958] hover:bg-[#a88243] text-[#221510] font-semibold text-sm rounded-[6px] border border-[#a88243] transition-colors text-center cursor-pointer"
        >
          Pôle Agro-industrie (Cacao)
        </button>

        <button
          type="button"
          onClick={() => onNavigate('technologies')}
          className="w-full sm:w-auto min-h-[44px] px-6 py-3.5 bg-[#1E3A5F] hover:bg-[#0F172A] text-[#FFFFFF] font-semibold text-sm rounded-[6px] border border-[#1E3A5F] transition-colors text-center cursor-pointer"
        >
          Pôle Technologies (TIC)
        </button>

        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="w-full sm:w-auto min-h-[44px] px-6 py-3.5 bg-white border border-[#d8cfc4] hover:bg-[#f2ece1] text-[#221510] font-medium text-sm rounded-[6px] transition-colors text-center cursor-pointer"
        >
          Accueil LEB-TIC SARL
        </button>
      </div>
    </section>
  );
};
