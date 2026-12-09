import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/home/HomeView';
import { AboutView } from './components/about/AboutView';
import { SavoirFaireView } from './components/savoir-faire/SavoirFaireView';
import { CatalogueView } from './components/catalogue/CatalogueView';
import { ProductDetailView } from './components/product/ProductDetailView';
import { QualityView } from './components/quality/QualityView';
import { TechnologiesView } from './components/technologies/TechnologiesView';
import { PartnershipsView } from './components/partnerships/PartnershipsView';
import { NewsView } from './components/news/NewsView';
import { ContactRfqView } from './components/contact/ContactRfqView';
import { CoaModal } from './components/modals/CoaModal';
import { TdsDownloadModal } from './components/modals/TdsDownloadModal';
import { TermsModal } from './components/modals/TermsModal';
import { PrivacyModal } from './components/modals/PrivacyModal';
import { NotFoundView } from './components/common/NotFoundView';
import { MobileStickyBar } from './components/common/MobileStickyBar';
import { CookieBanner } from './components/common/CookieBanner';
import { COCOA_PRODUCTS } from './data/products';
import { PROCESSING_BATCHES_DATA } from './data/pipelineData';
import { CocoaProduct, ProcessingBatch } from './types';

function parseLocation(): { view: string; productId?: string } {
  const path = window.location.pathname.replace(/^\/|\/$/g, '');
  if (!path || path === 'home' || path === 'accueil') {
    return { view: 'home' };
  }
  if (path === 'a-propos') {
    return { view: 'a-propos' };
  }
  if (path === 'agro-industrie' || path === 'catalogue') {
    return { view: 'agro-industrie' };
  }
  if (path === 'technologies') {
    return { view: 'technologies' };
  }
  if (path === 'partenariats') {
    return { view: 'partenariats' };
  }
  if (path === 'actualites') {
    return { view: 'actualites' };
  }
  if (path === 'savoir-faire') {
    return { view: 'savoir-faire' };
  }
  if (path.startsWith('produit/')) {
    const id = path.split('/')[1];
    const product = COCOA_PRODUCTS.find((p) => p.id === id || p.slug === id);
    if (product) {
      return { view: 'produit', productId: product.id };
    }
    return { view: 'not-found' };
  }
  if (path === 'qualite') {
    return { view: 'qualite' };
  }
  if (path === 'contact' || path === 'rfq') {
    return { view: 'contact' };
  }
  return { view: 'not-found' };
}

function getPageMeta(view: string, productId?: string): { title: string; description: string } {
  if (view === 'not-found') {
    return {
      title: 'Page introuvable (404) | LEB-TIC SARL',
      description:
        "La page demandée est introuvable. Accédez au pôle Agro-industrie ou au pôle Technologies de LEB-TIC SARL.",
    };
  }
  if (view === 'a-propos') {
    return {
      title: 'À propos de LEB-TIC SARL | Agro-industrie Cacao & Technologies',
      description:
        "Découvrez LEB-TIC SARL, entreprise ivoirienne opérant dans le négoce de dérivés du cacao (beurre, masse, poudre) et les solutions technologiques B2B.",
    };
  }
  if (view === 'agro-industrie' || view === 'catalogue') {
    return {
      title: 'Agro-industrie : Catalogue des Dérivés du Cacao (9 Références) | LEB-TIC SARL',
      description:
        'Négoce, approvisionnement et distribution de beurre de cacao, masse de cacao et poudre de cacao via notre réseau de partenaires industriels.',
    };
  }
  if (view === 'technologies') {
    return {
      title: 'Technologies : Conseil, Ingénierie IT, Infrastructures & Cybersécurité | LEB-TIC SARL',
      description:
        "Accompagnement des organisations dans leurs projets informatiques et numériques : conseil, ingénierie logicielle, infrastructures et cybersécurité.",
    };
  }
  if (view === 'partenariats') {
    return {
      title: 'Partenariats Industriels & Technologiques | LEB-TIC SARL',
      description:
        'Réseau de fournisseurs, partenaires industriels cacao, acheteurs internationaux et intégrateurs technologiques avec LEB-TIC SARL.',
    };
  }
  if (view === 'actualites') {
    return {
      title: 'Actualités & Repères Sectoriels Cacao & TIC | LEB-TIC SARL',
      description:
        'Notes de veille et actualités sur le négoce des dérivés du cacao, la conformité EUDR et les enjeux de cybersécurité et infrastructures IT.',
    };
  }
  if (view === 'savoir-faire') {
    return {
      title: 'Chaîne de Valeur & Standards Partenaires Cacao | LEB-TIC SARL',
      description:
        "Étapes industrielles de transformation suivies auprès de nos partenaires et exigences de traçabilité des lots de dérivés du cacao.",
    };
  }
  if (view === 'produit' && productId) {
    const product = COCOA_PRODUCTS.find((p) => p.id === productId || p.slug === productId);
    if (product) {
      return {
        title: `${product.name} | Spécifications B2B & TDS — LEB-TIC SARL`,
        description: `Spécifications techniques pour ${product.name} (négoce et distribution LEB-TIC SARL) : matière grasse, FFA/pH, conditionnements et fiche technique TDS.`,
      };
    }
  }
  if (view === 'qualite') {
    return {
      title: 'Exigences Qualité & Normes Partenaires Cacao | LEB-TIC SARL',
      description:
        'Cadre qualité, normes analytiques et certifications exigées auprès de notre réseau de fournisseurs et partenaires industriels.',
    };
  }
  if (view === 'contact') {
    return {
      title: 'Contact, Cotation B2B (RFQ) & Projets TIC | LEB-TIC SARL',
      description:
        'Demandez une cotation pour vos approvisionnements en dérivés de cacao, soumettez un projet informatique ou proposez un partenariat à LEB-TIC SARL.',
    };
  }
  return {
    title: 'LEB-TIC SARL | Négoce de Dérivés du Cacao & Solutions Technologiques',
    description:
      "LEB-TIC SARL : négoce, approvisionnement et distribution de dérivés du cacao (beurre, masse, poudre) et conseil, ingénierie informatique, infrastructures et cybersécurité en Côte d'Ivoire.",
  };
}

export default function App() {
  const initialRoute = parseLocation();
  const [currentView, setCurrentView] = useState<string>(initialRoute.view);
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialRoute.productId || COCOA_PRODUCTS[0].id
  );
  const [contactRequestType, setContactRequestType] = useState<string>('quote');

  // Panier RFQ initialisé depuis localStorage ou vide par défaut ([])
  const [selectedRfqProductIds, setSelectedRfqProductIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('b2b_rfq_basket');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (id) => typeof id === 'string' && COCOA_PRODUCTS.some((p) => p.id === id)
          );
        }
      }
    } catch {
      // Fallback silencieux si localStorage indisponible
    }
    return [];
  });

  // Synchronisation continue du panier RFQ dans le localStorage
  useEffect(() => {
    try {
      localStorage.setItem('b2b_rfq_basket', JSON.stringify(selectedRfqProductIds));
    } catch {
      // Fallback silencieux
    }
  }, [selectedRfqProductIds]);

  // Modal states
  const [coaModalOpen, setCoaModalOpen] = useState<boolean>(false);
  const [coaProduct, setCoaProduct] = useState<CocoaProduct | null>(null);
  const [coaBatch, setCoaBatch] = useState<ProcessingBatch | null>(null);

  const [tdsModalOpen, setTdsModalOpen] = useState<boolean>(false);
  const [tdsProduct, setTdsProduct] = useState<CocoaProduct | null>(null);

  const [termsModalOpen, setTermsModalOpen] = useState<boolean>(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState<boolean>(false);

  // Sync route on popstate (browser back/forward button)
  useEffect(() => {
    const handlePopState = () => {
      const route = parseLocation();
      setCurrentView(route.view);
      if (route.productId) {
        setSelectedProductId(route.productId);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync document.title and meta description dynamically based on current route
  useEffect(() => {
    const meta = getPageMeta(currentView, selectedProductId);
    document.title = meta.title;

    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', meta.description);

    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', meta.title);
    }

    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute('content', meta.description);
    }
  }, [currentView, selectedProductId]);

  // Navigation handler with URL pushState
  const navigateTo = (
    view: string,
    productId?: string,
    options?: { contactType?: string }
  ) => {
    let normalizedView = view;
    if (view === 'catalogue') normalizedView = 'agro-industrie';

    let targetPath = '/';
    if (normalizedView === 'a-propos') targetPath = '/a-propos';
    else if (normalizedView === 'agro-industrie') targetPath = '/agro-industrie';
    else if (normalizedView === 'technologies') targetPath = '/technologies';
    else if (normalizedView === 'partenariats') targetPath = '/partenariats';
    else if (normalizedView === 'actualites') targetPath = '/actualites';
    else if (normalizedView === 'savoir-faire') targetPath = '/savoir-faire';
    else if (normalizedView === 'produit' && productId) targetPath = `/produit/${productId}`;
    else if (normalizedView === 'qualite') targetPath = '/qualite';
    else if (normalizedView === 'contact') targetPath = '/contact';
    else if (normalizedView === 'not-found') targetPath = '/404';

    if (options?.contactType) {
      setContactRequestType(options.contactType);
    } else if (normalizedView === 'contact' && selectedRfqProductIds.length > 0) {
      setContactRequestType('quote');
    }

    window.history.pushState(null, '', targetPath);
    setCurrentView(normalizedView);
    if (productId) {
      setSelectedProductId(productId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // RFQ handlers
  const handleToggleRfq = (product: CocoaProduct) => {
    setSelectedRfqProductIds((prev) =>
      prev.includes(product.id) ? prev.filter((id) => id !== product.id) : [...prev, product.id]
    );
  };

  const handleAddProductToRfq = (product: CocoaProduct) => {
    if (!selectedRfqProductIds.includes(product.id)) {
      setSelectedRfqProductIds((prev) => [...prev, product.id]);
    }
  };

  const handleRemoveFromRfq = (id: string) => {
    setSelectedRfqProductIds((prev) => prev.filter((item) => item !== id));
  };

  // Modal open handlers
  const handleOpenSpecsForProduct = (product: CocoaProduct) => {
    setCoaProduct(product);
    setCoaBatch(null);
    setCoaModalOpen(true);
  };

  const handleOpenCoaForBatch = (batch: ProcessingBatch) => {
    setCoaBatch(batch);
    setCoaProduct(null);
    setCoaModalOpen(true);
  };

  const handleOpenTdsModal = (product: CocoaProduct) => {
    setTdsProduct(product);
    setTdsModalOpen(true);
  };

  const selectedProductsForRfq = COCOA_PRODUCTS.filter((p) =>
    selectedRfqProductIds.includes(p.id)
  );

  return (
    <div className="min-h-screen bg-[#fdf9f3] text-[#1c1c18] flex flex-col font-body pb-16 md:pb-0">
      {/* 1. En-tête à 7 entrées LEB-TIC SARL */}
      <Header
        currentView={currentView}
        onNavigate={navigateTo}
        onOpenRfq={() => navigateTo('contact')}
        rfqItemsCount={selectedRfqProductIds.length}
      />

      {/* 2. Contenu Principal */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {currentView === 'home' && (
          <HomeView
            onNavigate={navigateTo}
            onOpenSpecs={handleOpenSpecsForProduct}
            onToggleRfq={handleToggleRfq}
            selectedRfqProductIds={selectedRfqProductIds}
          />
        )}

        {currentView === 'a-propos' && <AboutView onNavigate={navigateTo} />}

        {(currentView === 'agro-industrie' || currentView === 'catalogue') && (
          <CatalogueView
            onOpenSpecs={handleOpenSpecsForProduct}
            onOpenTdsModal={handleOpenTdsModal}
            onToggleRfq={handleToggleRfq}
            onSelectProduct={(id) => navigateTo('produit', id)}
            onNavigate={navigateTo}
            selectedRfqProductIds={selectedRfqProductIds}
          />
        )}

        {currentView === 'technologies' && <TechnologiesView onNavigate={navigateTo} />}

        {currentView === 'partenariats' && <PartnershipsView onNavigate={navigateTo} />}

        {currentView === 'actualites' && <NewsView onNavigate={navigateTo} />}

        {currentView === 'savoir-faire' && (
          <SavoirFaireView
            onOpenCoaForBatch={handleOpenCoaForBatch}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'produit' && (
          <ProductDetailView
            productId={selectedProductId}
            onBack={() => navigateTo('agro-industrie')}
            onOpenTdsModal={handleOpenTdsModal}
            onToggleRfq={handleToggleRfq}
            onSelectProduct={(id) => navigateTo('produit', id)}
            isAddedToRfq={selectedRfqProductIds.includes(selectedProductId)}
          />
        )}

        {currentView === 'qualite' && (
          <QualityView
            onOpenCoa={() => {
              setCoaProduct(COCOA_PRODUCTS[0]);
              setCoaBatch(PROCESSING_BATCHES_DATA[0]);
              setCoaModalOpen(true);
            }}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'contact' && (
          <ContactRfqView
            selectedProducts={selectedProductsForRfq}
            onRemoveFromRfq={handleRemoveFromRfq}
            onAddProductToRfq={handleAddProductToRfq}
            initialRequestType={contactRequestType as any}
          />
        )}

        {currentView === 'not-found' && <NotFoundView onNavigate={navigateTo} />}
      </main>

      {/* 3. Pied de page LEB-TIC SARL */}
      <Footer
        onNavigate={navigateTo}
        onOpenTerms={() => setTermsModalOpen(true)}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
      />

      {/* 4. Modales Documentaires & Légales */}
      <CoaModal
        isOpen={coaModalOpen}
        onClose={() => setCoaModalOpen(false)}
        product={coaProduct}
        batch={coaBatch}
      />

      <TdsDownloadModal
        isOpen={tdsModalOpen}
        onClose={() => setTdsModalOpen(false)}
        product={tdsProduct}
      />

      <TermsModal isOpen={termsModalOpen} onClose={() => setTermsModalOpen(false)} />

      <PrivacyModal isOpen={privacyModalOpen} onClose={() => setPrivacyModalOpen(false)} />

      {/* 5. Bandeau cookies & barre mobile */}
      <CookieBanner onOpenPrivacy={() => setPrivacyModalOpen(true)} />

      <MobileStickyBar
        onOpenRfq={() => navigateTo('contact')}
        rfqItemsCount={selectedRfqProductIds.length}
      />
    </div>
  );
}
