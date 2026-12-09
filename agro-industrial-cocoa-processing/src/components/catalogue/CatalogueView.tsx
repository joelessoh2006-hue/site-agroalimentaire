import React, { useState, useMemo, useEffect } from 'react';
import { CocoaProduct, ProductCategory, IndustrySector } from '../../types';
import { COCOA_PRODUCTS } from '../../data/products';
import { Search, RotateCcw, LayoutGrid, Table as TableIcon, ShieldCheck } from 'lucide-react';
import { ProductCard } from '../ProductCard';

interface CatalogueViewProps {
  onOpenSpecs: (product: CocoaProduct) => void;
  onOpenTdsModal: (product: CocoaProduct) => void;
  onToggleRfq: (product: CocoaProduct) => void;
  onSelectProduct: (productId: string) => void;
  onNavigate?: (view: string) => void;
  selectedRfqProductIds: string[];
}

export const CatalogueView: React.FC<CatalogueViewProps> = ({
  onOpenTdsModal,
  onToggleRfq,
  onSelectProduct,
  onNavigate,
  selectedRfqProductIds,
}) => {
  const getInitialFilters = (): {
    industry: IndustrySector | 'all';
    category: ProductCategory | 'all';
    search: string;
  } => {
    const params = new URLSearchParams(window.location.search);
    const ind = params.get('industry');
    const cat = params.get('category');
    const q = params.get('q') || '';
    return {
      industry: ind === 'alimentaire' || ind === 'cosmetique' ? (ind as IndustrySector) : 'all',
      category: cat === 'beurres' || cat === 'poudres' || cat === 'masses' ? (cat as ProductCategory) : 'all',
      search: q,
    };
  };

  const initial = getInitialFilters();
  const [selectedIndustry, setSelectedIndustry] = useState<IndustrySector | 'all'>(initial.industry);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>(initial.category);
  const [searchQuery, setSearchQuery] = useState<string>(initial.search);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (selectedIndustry !== 'all') params.set('industry', selectedIndustry);
    else params.delete('industry');

    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    else params.delete('category');

    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    else params.delete('q');

    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);
  }, [selectedIndustry, selectedCategory, searchQuery]);

  const filteredProducts = useMemo(() => {
    return COCOA_PRODUCTS.filter((product) => {
      if (selectedIndustry !== 'all' && !product.industry.includes(selectedIndustry)) {
        return false;
      }
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchName = product.name.toLowerCase().includes(q);
        const matchCommercial = product.commercialName.toLowerCase().includes(q);
        const matchDesc = product.description.toLowerCase().includes(q);
        const matchInci = product.inciName?.toLowerCase().includes(q) ?? false;
        const matchApps = product.applications.some((app) => app.toLowerCase().includes(q));
        const matchSpecs = Object.values(product.specs).some((val) => val.toLowerCase().includes(q));

        if (!matchName && !matchCommercial && !matchDesc && !matchInci && !matchApps && !matchSpecs) {
          return false;
        }
      }
      return true;
    });
  }, [selectedIndustry, selectedCategory, searchQuery]);

  const hasActiveFilters =
    selectedIndustry !== 'all' || selectedCategory !== 'all' || searchQuery.trim() !== '';

  const handleResetFilters = () => {
    setSelectedIndustry('all');
    setSelectedCategory('all');
    setSearchQuery('');
  };

  const countByIndustry = (ind: IndustrySector) =>
    COCOA_PRODUCTS.filter((p) => p.industry.includes(ind)).length;

  const countByCategory = (cat: ProductCategory) =>
    COCOA_PRODUCTS.filter((p) => p.category === cat).length;

  return (
    <section className="space-y-8">
      {/* En-tête Pôle Agro-industrie LEB-TIC SARL */}
      <div className="border-b border-[#E4DDD3] pb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#7A561C] uppercase tracking-wider font-bold">
          <span>PÔLE AGRO-INDUSTRIE · LEB-TIC SARL</span>
          <span>·</span>
          <span>NÉGOCE, APPROVISIONNEMENT & DISTRIBUTION DE DÉRIVÉS DU CACAO</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#221510]">
              Catalogue des Dérivés du Cacao (9 Références)
            </h1>
            <p className="font-body text-sm text-[#4f4541] max-w-3xl mt-1.5 leading-relaxed">
              Beurres de cacao, masses de cacao et poudres de cacao sourcés auprès de notre réseau de fournisseurs et partenaires industriels pour les marchés locaux et internationaux, dans une trajectoire de transformation industrielle à moyen terme.
            </p>
          </div>

          {onNavigate && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('qualite')}
                className="min-h-[44px] px-3.5 py-2 text-xs font-display font-semibold text-[#221510] bg-[#FFFFFF] border border-[#E4DDD3] hover:border-[#7A561C] rounded-[6px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#2E5A36]" />
                <span>Standards Qualité Partenaires</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('savoir-faire')}
                className="min-h-[44px] px-3.5 py-2 text-xs font-display font-semibold text-[#221510] bg-[#FAF7F2] border border-[#E4DDD3] hover:border-[#7A561C] rounded-[6px] transition-colors cursor-pointer"
              >
                Chaîne de valeur cacao
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 1. Toolbar industrielle unifiée + Bascule Grille / Comparateur */}
      <div
        role="search"
        aria-label="Barre d'outils et filtres du catalogue"
        className="bg-white border border-[#E4DDD3] rounded-lg p-3 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3"
      >
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Rechercher un ingrédient par nom, INCI, point de fusion, application"
            placeholder="Filtrer par nom, référence, INCI, point de fusion..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-[44px] pl-9 pr-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C] focus:bg-white text-[#221510] placeholder:text-[#57534E] transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <label htmlFor="cat-industry-select" className="font-mono text-[10px] text-[#57534E] uppercase font-bold shrink-0">
              Application :
            </label>
            <select
              id="cat-industry-select"
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value as any)}
              className="min-h-[44px] text-xs font-mono bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] px-2.5 py-2 text-[#221510] focus:outline-none focus:border-[#7A561C] cursor-pointer"
            >
              <option value="all">Toutes ({COCOA_PRODUCTS.length})</option>
              <option value="alimentaire">Agroalimentaire ({countByIndustry('alimentaire')})</option>
              <option value="cosmetique">Cosmétique ({countByIndustry('cosmetique')})</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <label htmlFor="cat-family-select" className="font-mono text-[10px] text-[#57534E] uppercase font-bold shrink-0">
              Famille :
            </label>
            <select
              id="cat-family-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="min-h-[44px] text-xs font-mono bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] px-2.5 py-2 text-[#221510] focus:outline-none focus:border-[#7A561C] cursor-pointer"
            >
              <option value="all">Toutes ({COCOA_PRODUCTS.length})</option>
              <option value="beurres">Beurres ({countByCategory('beurres')})</option>
              <option value="poudres">Poudres ({countByCategory('poudres')})</option>
              <option value="masses">Masses & Tourteaux ({countByCategory('masses')})</option>
            </select>
          </div>

          {/* Bascule Vue Grille / Tableau comparateur */}
          <div className="inline-flex border border-[#E4DDD3] rounded-[6px] overflow-hidden bg-[#FAF7F2]">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`min-h-[44px] px-3 py-2 text-xs font-mono inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#221510] text-[#FFFFFF] font-semibold'
                  : 'text-[#221510] hover:bg-[#EFE9DF]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grille</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`min-h-[44px] px-3 py-2 text-xs font-mono inline-flex items-center gap-1.5 cursor-pointer transition-colors border-l border-[#E4DDD3] ${
                viewMode === 'table'
                  ? 'bg-[#221510] text-[#FFFFFF] font-semibold'
                  : 'text-[#221510] hover:bg-[#EFE9DF]'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>Comparateur</span>
            </button>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-[44px] inline-flex items-center gap-1 text-[11px] font-mono text-[#57534E] hover:text-[#221510] underline cursor-pointer px-2 py-1"
              title="Réinitialiser tous les filtres"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Effacer</span>
            </button>
          )}
        </div>

        <div className="font-mono text-xs font-bold text-[#221510] bg-[#FAF7F2] border border-[#E4DDD3] px-3 py-2 rounded-[4px] whitespace-nowrap text-center shrink-0">
          INDEX · {filteredProducts.length} RÉFÉRENCE{filteredProducts.length > 1 ? 'S' : ''} DISPONIBLE{filteredProducts.length > 1 ? 'S' : ''}
        </div>
      </div>

      {/* 2. Affichage Grille ou Tableau Comparateur */}
      {filteredProducts.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onOpenTdsModal={onOpenTdsModal}
                onToggleRfq={onToggleRfq}
                isAddedToRfq={selectedRfqProductIds.includes(product.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[780px]">
                <thead>
                  <tr className="bg-[#FAF7F2] border-b border-[#E4DDD3] font-display text-[11px] uppercase tracking-wider text-[#221510]">
                    <th className="py-3.5 px-4">Référence</th>
                    <th className="py-3.5 px-4">Famille</th>
                    <th className="py-3.5 px-4">Matière Grasse</th>
                    <th className="py-3.5 px-4">pH / FFA</th>
                    <th className="py-3.5 px-4">Fusion / Finesse</th>
                    <th className="py-3.5 px-4">MOQ</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4DDD3] font-mono text-xs">
                  {filteredProducts.map((product) => {
                    const added = selectedRfqProductIds.includes(product.id);
                    return (
                      <tr key={product.id} className="hover:bg-[#FAF7F2]/70 transition-colors">
                        <td className="py-3 px-4 font-sans">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product.id)}
                            className="min-h-[44px] text-left font-semibold text-[#221510] hover:text-[#7A561C] cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </td>
                        <td className="py-3 px-4 uppercase text-[#57534E]">{product.category}</td>
                        <td className="py-3 px-4 text-[#221510] font-semibold">
                          {product.specs['matiere_grasse'] || '—'}
                        </td>
                        <td className="py-3 px-4 text-[#221510]">
                          {product.specs['ph'] || product.specs['acides_gras_libres_ffa'] || '—'}
                        </td>
                        <td className="py-3 px-4 text-[#221510]">
                          {product.specs['point_fusion'] || product.specs['finesse_tamis_75um'] || '—'}
                        </td>
                        <td className="py-3 px-4 text-[#57534E]">{product.moq.split('(')[0]}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => onToggleRfq(product)}
                            className={`min-h-[44px] px-3 py-2 rounded-[6px] text-xs font-sans font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                              added
                                ? 'bg-[#2E5A36] text-white border-[#2E5A36]'
                                : 'bg-[#221510] text-white border-[#221510] hover:bg-[#C29958] hover:text-[#221510] hover:border-[#C29958]'
                            }`}
                          >
                            {added ? 'Ajouté ✓' : '+ Devis RFQ'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-12 text-center space-y-4 max-w-lg mx-auto">
          <div className="font-mono text-xs font-bold text-[#7A561C] bg-[#FAF7F2] border border-[#E4DDD3] px-3 py-1.5 rounded-[4px] inline-block">
            INVENTAIRE · 0 CORRESPONDANCE
          </div>
          <h3 className="font-display text-lg font-bold text-[#221510]">
            Aucun ingrédient ne correspond à ces critères
          </h3>
          <p className="font-body text-xs text-[#57534E] leading-relaxed">
            Modifiez votre terme de recherche ou sélectionnez une autre combinaison d'application et de famille de dérivé.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-[44px] px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors cursor-pointer border border-[#b08745]"
            >
              Afficher les 9 produits disponibles
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
