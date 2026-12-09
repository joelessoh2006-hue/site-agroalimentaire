import React, { useState, useEffect } from 'react';
import { CocoaProduct } from '../../types';
import { COCOA_PRODUCTS } from '../../data/products';
import {
  Send,
  CheckCircle2,
  Trash2,
  Plus,
  AlertCircle,
  Search
} from 'lucide-react';
import { TurnstileWidget } from '../common/TurnstileWidget';

type ContactRequestType = 'quote' | 'sample' | 'contract' | 'tech_project' | 'partnership';

interface ContactRfqViewProps {
  selectedProducts: CocoaProduct[];
  onRemoveFromRfq: (id: string) => void;
  onAddProductToRfq: (product: CocoaProduct) => void;
  initialRequestType?: ContactRequestType;
}

export const ContactRfqView: React.FC<ContactRfqViewProps> = ({
  selectedProducts,
  onRemoveFromRfq,
  onAddProductToRfq,
  initialRequestType = 'quote',
}) => {
  const [requestType, setRequestType] = useState<ContactRequestType>(initialRequestType);
  const [companyName, setCompanyName] = useState('');
  const [vatNumber, setVatNumber] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [country, setCountry] = useState('');
  const [industrySector, setIndustrySector] = useState('');
  const [targetVolume, setTargetVolume] = useState('');
  const [sampleSize, setSampleSize] = useState<'250g' | '500g' | '1kg' | ''>('');
  const [incoterm, setIncoterm] = useState('');
  const [destinationPort, setDestinationPort] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Suivi de dossier sans mot de passe
  const [lookupRef, setLookupRef] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<{
    reference: string;
    status: string;
    createdAt: string;
    isSample: boolean;
  } | null>(null);

  useEffect(() => {
    if (initialRequestType) {
      setRequestType(initialRequestType);
    }
  }, [initialRequestType]);

  const isAgroRequest =
    requestType === 'quote' || requestType === 'sample' || requestType === 'contract';

  const isFreeEmailDomain =
    /@(gmail\.com|yahoo\.[a-z]+|hotmail\.[a-z]+|outlook\.[a-z]+|proton\.[a-z]+)$/i.test(contactEmail);

  const unselectedProducts = COCOA_PRODUCTS.filter(
    (p) => !selectedProducts.some((sp) => sp.id === p.id)
  );

  const handleStatusLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);

    const trimmed = lookupRef.trim().toUpperCase();
    if (!/^RFQ-\d{4}-\d{6}$/.test(trimmed)) {
      setLookupError('Format attendu : RFQ-AAAA-XXXXXX (ex. RFQ-2026-123456).');
      return;
    }

    setLookupLoading(true);
    try {
      const res = await fetch(`/api/rfq/status/${encodeURIComponent(trimmed)}`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        setLookupError(data.message || 'Aucun dossier trouvé pour cette référence.');
        return;
      }
      setLookupResult({
        reference: data.reference,
        status: data.status,
        createdAt: data.createdAt,
        isSample: Boolean(data.isSample),
      });
    } catch {
      setLookupError('Impossible de vérifier le statut pour le moment.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    if (isAgroRequest && selectedProducts.length === 0) {
      setErrorMessage('Veuillez sélectionner au moins un dérivé de cacao dans votre demande.');
      return;
    }

    if (!companyName.trim() || !contactEmail.trim() || !contactName.trim()) {
      setErrorMessage('Veuillez renseigner les champs obligatoires (Entreprise, Contact, E-mail).');
      return;
    }

    if (!country.trim()) {
      setErrorMessage('Veuillez sélectionner le pays de votre organisation.');
      return;
    }

    if (isAgroRequest && !destinationPort.trim()) {
      setErrorMessage('Veuillez renseigner le port ou lieu de livraison souhaité.');
      return;
    }

    if (!isAgroRequest && projectDescription.trim().length < 10) {
      setErrorMessage('Veuillez décrire brièvement votre projet TIC ou proposition de partenariat (au moins 10 caractères).');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        requestType,
        companyName: companyName.trim(),
        vatNumber: vatNumber.trim(),
        contactName: contactName.trim(),
        contactEmail: contactEmail.trim(),
        contactPhone: contactPhone.trim(),
        country: country.trim(),
        industrySector: industrySector.trim() || (isAgroRequest ? 'Agro-industrie' : 'Technologies / Partenariat'),
        targetVolume: isAgroRequest ? targetVolume.trim() || undefined : undefined,
        sampleSize: requestType === 'sample' && sampleSize ? sampleSize : undefined,
        incoterm: isAgroRequest ? incoterm.trim() || undefined : undefined,
        destinationPort: isAgroRequest ? destinationPort.trim() : undefined,
        projectDescription: projectDescription.trim(),
        selectedProductIds: isAgroRequest ? selectedProducts.map((p) => p.id) : [],
        honeypot,
        turnstileToken: turnstileToken || undefined,
      };

      const response = await fetch('/api/rfq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.message || 'Une erreur est survenue lors de la validation de votre demande.');
        if (data.errors && Array.isArray(data.errors)) {
          const mappedErrors: Record<string, string> = {};
          data.errors.forEach((err: { field: string; message: string }) => {
            mappedErrors[err.field] = err.message;
          });
          setFieldErrors(mappedErrors);
        }
        return;
      }

      setSubmittedRef(data.reference);
    } catch {
      setErrorMessage(
        'Impossible de joindre le serveur de traitement. Veuillez vérifier votre connexion ou réessayer ultérieurement.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrorMessage(null);
    setFieldErrors({});
    setTurnstileToken(null);
  };

  if (submittedRef) {
    return (
      <div className="max-w-3xl mx-auto bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-8 sm:p-12 text-center space-y-6">
        <div className="w-14 h-14 bg-[#2E5A36]/10 text-[#2E5A36] rounded-[8px] border border-[#2E5A36]/30 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs text-[#7A561C] uppercase tracking-widest font-bold">
            DOSSIER ENREGISTRÉ AVEC SUCCÈS · LEB-TIC SARL
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#221510]">
            Votre Demande est Enregistrée
          </h2>
          <p className="font-body text-xs sm:text-sm text-[#4f4541] max-w-lg mx-auto">
            Conservez votre numéro de référence ci-dessous pour suivre l'avancement de votre dossier sur le portail Contact sans créer de compte.
          </p>
        </div>

        <div className="bg-[#F8F4EE] border border-[#E4DDD3] rounded-[6px] p-5 text-left font-mono text-xs space-y-2.5 max-w-xl mx-auto">
          <div className="flex justify-between border-b border-[#E4DDD3] pb-2 text-sm">
            <span className="text-[#57534E]">RÉFÉRENCE DE DOSSIER :</span>
            <strong className="text-[#221510] font-bold">{submittedRef}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-[#57534E]">Nature :</span>
            <span className="text-[#221510] font-semibold uppercase">{requestType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#57534E]">Organisation :</span>
            <span className="text-[#221510] font-medium">{companyName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#57534E]">Contact :</span>
            <span className="text-[#221510] font-medium">{contactName} ({contactEmail})</span>
          </div>
          {isAgroRequest && (
            <>
              <div className="flex justify-between">
                <span className="text-[#57534E]">Destination :</span>
                <span className="text-[#221510] font-medium">{incoterm || 'À préciser'} ({destinationPort})</span>
              </div>
              <div className="border-t border-[#E4DDD3] pt-2">
                <span className="text-[#57534E] block mb-1.5 font-bold">
                  Dérivés sélectionnés ({selectedProducts.length}) :
                </span>
                <ul className="list-disc pl-5 text-[#221510] space-y-0.5">
                  {selectedProducts.map((p) => (
                    <li key={p.id}>{p.name}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="pt-2 flex justify-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] px-6 py-2.5 text-xs font-display font-semibold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors cursor-pointer border border-[#b08745]"
          >
            Nouvelle Demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* 1. Header */}
      <div className="border-b border-[#E4DDD3] pb-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#7A561C] uppercase tracking-wider font-bold">
          <span>PORTAIL CONTACT, COTATION CACAO & PROJETS TIC · LEB-TIC SARL</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#221510]">
              Contact, Demandes RFQ & Suivi de Dossier
            </h1>
            <p className="font-body text-sm text-[#4f4541] max-w-2xl mt-1 leading-relaxed">
              Déposez une demande de cotation ou d'échantillons sur nos dérivés de cacao, soumettez un besoin en ingénierie informatique / cybersécurité ou proposez un partenariat.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Formulaire principal (8 cols) */}
        <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 sm:p-8 space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Honeypot hidden input */}
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                name="tax_registration_internal_id"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                autoComplete="off"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="p-4 bg-red-50 border border-red-200 rounded-[6px] flex items-start gap-3 text-red-800"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <span className="font-bold block">{errorMessage}</span>
                  {Object.keys(fieldErrors).length > 0 && (
                    <ul className="list-disc pl-4 space-y-0.5 text-red-700">
                      {Object.entries(fieldErrors).map(([field, msg]) => (
                        <li key={field}>
                          <strong className="font-semibold">{field} :</strong> {msg}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {/* 1. Nature de la Requête (5 options bi-pôles) */}
            <div className="space-y-2.5">
              <label className="font-display text-xs font-bold uppercase tracking-wider text-[#4A2C21] block">
                1. Nature de Votre Demande :
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {[
                  { id: 'quote', title: 'Cotation Cacao (Spot)', sub: 'Beurre, masse, poudre' },
                  { id: 'sample', title: 'Échantillons Cacao', sub: '250 g à 1 kg R&D' },
                  { id: 'contract', title: 'Approvisionnement Suivi', sub: 'Contrats récurrents' },
                  { id: 'tech_project', title: 'Projet Technologies (TIC)', sub: 'Conseil, dev, cyber, réseau' },
                  { id: 'partnership', title: 'Partenariat B2B', sub: 'Fournisseur, acheteur, IT' },
                ].map((opt) => {
                  const active = requestType === opt.id;
                  const isTech = opt.id === 'tech_project';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRequestType(opt.id as ContactRequestType)}
                      className={`min-h-[44px] p-3 text-left rounded-[6px] border text-xs font-display font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                        active
                          ? isTech
                            ? 'bg-[#1E3A5F] text-[#FFFFFF] border-[#1E3A5F]'
                            : 'bg-[#221510] text-[#FFFFFF] border-[#221510]'
                          : 'bg-[#FAF7F2] text-[#221510] border-[#E4DDD3] hover:border-[#7A561C]'
                      }`}
                    >
                      <span className="block font-bold">{opt.title}</span>
                      <span className="text-[11px] block opacity-85 mt-0.5 normal-case font-body">
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2 & 3 : Spécifications Cacao si requête Agro */}
            {isAgroRequest && (
              <>
                <div className="space-y-3 border-t border-[#E4DDD3] pt-6">
                  <div className="flex items-center justify-between">
                    <label className="font-display text-xs font-bold uppercase tracking-wider text-[#4A2C21] block">
                      2. Dérivés du Cacao Ciblés ({selectedProducts.length} sélectionnés) :
                    </label>
                  </div>

                  {selectedProducts.length > 0 ? (
                    <div className="space-y-2">
                      {selectedProducts.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between p-3 bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#7A561C]" />
                            <span className="font-bold text-[#221510]">{p.name}</span>
                            <span className="font-mono text-[10px] text-[#57534E]">({p.category.toUpperCase()})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveFromRfq(p.id)}
                            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#57534E] hover:text-red-700 p-1 transition-colors cursor-pointer"
                            title="Retirer de la demande"
                            aria-label={`Retirer ${p.name} de la demande`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 bg-[#F8F4EE] border border-dashed border-[#E4DDD3] rounded-[6px] text-center text-xs text-[#57534E]">
                      Aucun dérivé sélectionné pour le moment. Choisissez parmi les références ci-dessous :
                    </div>
                  )}

                  {unselectedProducts.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {unselectedProducts.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onAddProductToRfq(p)}
                          className="min-h-[44px] px-3 py-2 text-xs font-sans bg-[#FFFFFF] border border-[#E4DDD3] hover:border-[#7A561C] rounded-[6px] text-[#221510] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 text-[#7A561C] shrink-0" />
                          <span>{p.name.split('(')[0]}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-4 border-t border-[#E4DDD3] pt-6">
                  <label className="font-display text-xs font-bold uppercase tracking-wider text-[#4A2C21] block">
                    3. Spécifications Logistiques & Volumes :
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {requestType === 'sample' ? (
                      <div>
                        <label htmlFor="rfq-sample-size" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                          Format d'Échantillon :
                        </label>
                        <select
                          id="rfq-sample-size"
                          value={sampleSize}
                          onChange={(e) => setSampleSize(e.target.value as any)}
                          className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C]"
                        >
                          <option value="">Sélectionnez un format...</option>
                          <option value="250g">250 g (Évaluation laboratoire)</option>
                          <option value="500g">500 g (Essais de formulation)</option>
                          <option value="1kg">1 kg (Tests pilote d'atelier)</option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label htmlFor="rfq-volume" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                          Volume Prévisionnel :
                        </label>
                        <input
                          id="rfq-volume"
                          type="text"
                          placeholder="Ex : 5 tonnes, 1 conteneur FCL..."
                          value={targetVolume}
                          onChange={(e) => setTargetVolume(e.target.value)}
                          className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C]"
                        />
                      </div>
                    )}

                    <div>
                      <label htmlFor="rfq-incoterm" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                        Incoterm Souhaité :
                      </label>
                      <select
                        id="rfq-incoterm"
                        value={incoterm}
                        onChange={(e) => setIncoterm(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C]"
                      >
                        <option value="">Sélectionnez un Incoterm...</option>
                        <option value="EXW / Local Côte d'Ivoire">EXW / Livraison Locale Côte d'Ivoire</option>
                        <option value="FOB Côte d'Ivoire (Abidjan / San Pedro)">FOB Côte d'Ivoire (Abidjan / San Pedro)</option>
                        <option value="CIF Port de destination convenu">CIF Port de destination convenu</option>
                        <option value="À définir avec l'équipe">À définir selon volume</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-destination" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                      Ville ou Port de Destination <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="rfq-destination"
                      type="text"
                      placeholder="Ex : Abidjan, Dakar, Le Havre, Rotterdam..."
                      value={destinationPort}
                      onChange={(e) => setDestinationPort(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C]"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Coordonnées de l'Organisation */}
            <div className="space-y-4 border-t border-[#E4DDD3] pt-6">
              <label className="font-display text-xs font-bold uppercase tracking-wider text-[#4A2C21] block">
                {isAgroRequest ? '4.' : '2.'} Informations Organisation & Contact :
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rfq-company" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                    Raison Sociale / Organisation <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    required
                    placeholder="Nom officiel de votre structure"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div>
                  <label htmlFor="rfq-vat" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                    N° RCCM / TVA / Identifiant Fiscal :
                  </label>
                  <input
                    id="rfq-vat"
                    type="text"
                    placeholder="Optionnel"
                    value={vatNumber}
                    onChange={(e) => setVatNumber(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div>
                  <label htmlFor="rfq-contact-name" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                    Nom & Fonction <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="rfq-contact-name"
                    type="text"
                    required
                    placeholder="Prénom et Nom du contact"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div>
                  <label htmlFor="rfq-email" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                    E-mail Professionnel <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    required
                    placeholder="contact@votre-entreprise.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className={`w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border rounded-[6px] focus:outline-none focus:bg-[#FFFFFF] ${
                      fieldErrors['contactEmail']
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#E4DDD3] focus:border-[#7A561C]'
                    }`}
                  />
                  {fieldErrors['contactEmail'] && (
                    <span className="text-[11px] text-red-700 block mt-1 font-medium">
                      {fieldErrors['contactEmail']}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="rfq-phone" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                    Téléphone (avec indicatif) :
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    placeholder="+225 ..."
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C] focus:bg-[#FFFFFF]"
                  />
                </div>

                <div>
                  <label htmlFor="rfq-country" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                    Pays <span className="text-red-700">*</span>
                  </label>
                  <select
                    id="rfq-country"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C] focus:bg-[#FFFFFF]"
                  >
                    <option value="">Sélectionnez un pays...</option>
                    <option value="CI">Côte d'Ivoire</option>
                    <option value="SN">Sénégal</option>
                    <option value="GH">Ghana</option>
                    <option value="FR">France</option>
                    <option value="BE">Belgique</option>
                    <option value="CH">Suisse</option>
                    <option value="DE">Allemagne</option>
                    <option value="NL">Pays-Bas</option>
                    <option value="GB">Royaume-Uni</option>
                    <option value="US">États-Unis</option>
                    <option value="CA">Canada</option>
                    <option value="OTHER">Autre pays</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="rfq-sector" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                    {requestType === 'tech_project'
                      ? 'Domaine Technologique Principal :'
                      : requestType === 'partnership'
                      ? 'Type de Partenariat Envisagé :'
                      : "Secteur d'Activité :"}
                  </label>
                  <select
                    id="rfq-sector"
                    value={industrySector}
                    onChange={(e) => setIndustrySector(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C]"
                  >
                    <option value="">Sélectionnez...</option>
                    {requestType === 'tech_project' ? (
                      <>
                        <option value="Conseil & Schéma Directeur IT">Conseil & Schéma Directeur IT</option>
                        <option value="Ingénierie & Développement Logiciel">Ingénierie & Développement Logiciel</option>
                        <option value="Infrastructures Réseaux & Systèmes">Infrastructures Réseaux & Systèmes</option>
                        <option value="Cybersécurité & Audit">Cybersécurité & Audit</option>
                      </>
                    ) : requestType === 'partnership' ? (
                      <>
                        <option value="Fournisseur / Unité Industrielle Cacao">Fournisseur / Unité Industrielle Cacao</option>
                        <option value="Acheteur / Distributeur International">Acheteur / Distributeur International</option>
                        <option value="Partenaire Technologique / Intégrateur">Partenaire Technologique / Intégrateur</option>
                      </>
                    ) : (
                      <>
                        <option value="Chocolaterie Industrielle">Chocolaterie Industrielle</option>
                        <option value="Biscuiterie & Pâtisserie">Biscuiterie & Pâtisserie</option>
                        <option value="Confiserie & Glacerie">Confiserie & Glacerie</option>
                        <option value="Cosmétique & Dermopharmacie">Cosmétique & Dermopharmacie</option>
                        <option value="Négoce & Distribution">Négoce & Distribution</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              {isFreeEmailDomain && (
                <div className="flex items-start gap-2 p-3 bg-[#FAF7F2] border border-[#E4DDD3] rounded-[4px] text-xs text-[#7A561C]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Astuce : une adresse e-mail professionnelle (nom de domaine d'entreprise) facilite le traitement prioritaire de votre dossier.
                  </span>
                </div>
              )}

              <div>
                <label htmlFor="rfq-desc" className="block text-xs font-display font-semibold uppercase text-[#4A2C21] mb-1">
                  {isAgroRequest
                    ? 'Précisions techniques ou logistiques :'
                    : 'Description du projet TIC ou de la proposition de partenariat * :'}
                </label>
                <textarea
                  id="rfq-desc"
                  rows={4}
                  required={!isAgroRequest}
                  placeholder={
                    isAgroRequest
                      ? 'Précisez vos critères particuliers (pH, conditionnement, fréquence...)'
                      : 'Décrivez votre besoin, vos objectifs, vos contraintes de sécurité ou votre proposition de collaboration...'
                  }
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  className="w-full p-3 text-xs bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C] focus:bg-[#FFFFFF]"
                />
              </div>
            </div>

            <div className="pt-2">
              <TurnstileWidget
                action="rfq-submission"
                onVerify={(token) => {
                  setTurnstileToken(token);
                  setErrorMessage(null);
                }}
                onExpire={() => setTurnstileToken(null)}
                onError={(errCode) => {
                  console.warn('[Contact] Erreur challenge Turnstile :', errCode);
                }}
              />
            </div>

            <div className="pt-2 border-t border-[#E4DDD3]">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[44px] py-3.5 px-6 text-xs font-display font-bold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] disabled:opacity-50 transition-colors cursor-pointer flex items-center justify-center gap-2 border border-[#b08745]"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isSubmitting ? 'Transmission en cours...' : 'Envoyer la Demande à LEB-TIC SARL'}
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* Colonne latérale (4 cols) : Suivi de dossier + Identité LEB-TIC SARL + Anti-usurpation */}
        <div className="lg:col-span-4 space-y-6">
          {/* Suivi de Dossier sans mot de passe */}
          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E4DDD3] pb-2 text-xs font-mono">
              <span className="text-[#7A561C] font-bold">SUIVI DE DOSSIER</span>
              <span className="text-[10px] text-[#57534E] bg-[#FAF7F2] px-1.5 py-0.5 rounded-[3px] border border-[#E4DDD3]">
                SANS COMPTE
              </span>
            </div>
            <p className="font-body text-xs text-[#4f4541] leading-relaxed">
              Saisissez votre référence (ex. <code className="font-mono text-[#221510]">RFQ-2026-123456</code>) pour consulter l'état d'avancement.
            </p>
            <form onSubmit={handleStatusLookup} className="space-y-2.5">
              <input
                type="text"
                aria-label="Référence du dossier RFQ"
                placeholder="RFQ-2026-XXXXXX"
                value={lookupRef}
                onChange={(e) => setLookupRef(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-xs font-mono bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#7A561C]"
              />
              <button
                type="submit"
                disabled={lookupLoading}
                className="w-full min-h-[44px] px-4 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#FFFFFF] bg-[#221510] hover:bg-[#4A2C21] rounded-[6px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{lookupLoading ? 'Recherche...' : 'Vérifier le statut'}</span>
              </button>
            </form>

            {lookupError && (
              <p className="text-xs text-red-700 font-medium">{lookupError}</p>
            )}

            {lookupResult && (
              <div className="p-3 bg-[#FAF7F2] border border-[#E4DDD3] rounded-[6px] font-mono text-xs space-y-1">
                <div className="text-[#221510] font-bold">{lookupResult.reference}</div>
                <div className="text-[#2E5A36] font-bold uppercase">Statut : {lookupResult.status}</div>
                <div className="text-[#57534E] text-[11px]">
                  Enregistré le : {new Date(lookupResult.createdAt).toLocaleDateString('fr-FR')}
                </div>
              </div>
            )}
          </div>

          {/* Fiche Entreprise LEB-TIC SARL */}
          <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E4DDD3] pb-2 text-xs font-mono">
              <span className="text-[#7A561C] font-bold">SIÈGE SOCIAL</span>
              <span className="text-[10px] text-[#57534E] bg-[#FAF7F2] px-1.5 py-0.5 rounded-[3px] border border-[#E4DDD3]">
                CI · B2B
              </span>
            </div>
            <h3 className="font-display text-base font-bold text-[#221510]">
              LEB-TIC SARL
            </h3>
            <p className="font-body text-xs text-[#4f4541] leading-relaxed">
              Entreprise ivoirienne opérant sur les marchés locaux, africains et internationaux (Pôle Agro-industrie Cacao & Pôle Technologies TIC).
            </p>
            <div className="pt-2 text-xs font-mono text-[#57534E] space-y-1 border-t border-[#E4DDD3]/60">
              <div>Pays : République de Côte d'Ivoire</div>
              <div>Coordonnées directes (adresse, tél, WhatsApp Business, e-mail officiel) : à renseigner avant mise en production.</div>
            </div>
          </div>

          {/* Notice Anti-Usurpation Commerciale */}
          <div className="bg-[#221510] text-[#F8F4EE] border border-[#4A2C21] rounded-[8px] p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-[#4A2C21] pb-2 text-xs font-mono">
              <span className="text-[#C29958] font-bold">VÉRIFICATION COMMERCIALE</span>
              <span className="text-[10px] text-[#C29958] bg-[#4A2C21]/70 px-1.5 py-0.5 rounded-[3px] border border-[#4A2C21]">
                ANTI-FRAUDE
              </span>
            </div>
            <p className="font-body text-xs text-[#E4DDD3]/90 leading-relaxed">
              Dans le négoce de matières premières et l'ingénierie IT, méfiez-vous des intermédiaires non mandatés. Toute cotation, facture proforma ou engagement contractuel de <strong>LEB-TIC SARL</strong> est confirmé exclusivement par nos canaux officiels vérifiés.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
