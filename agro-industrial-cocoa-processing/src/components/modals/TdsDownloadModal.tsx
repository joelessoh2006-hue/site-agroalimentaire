import React, { useState } from 'react';
import { CocoaProduct } from '../../types';
import { X, FileText, CheckCircle2, AlertCircle, Send, Download } from 'lucide-react';

/**
 * Produits disposant actuellement d'une fiche technique PDF officielle validée.
 * Les autres références restent en mode « sur demande ».
 */
export const AVAILABLE_TDS_SLUGS = new Set([
  'beurre-cacao-naturel-alimentaire',
  'masse-cacao-alimentaire',
  'beurre-cacao-desodorise-blanc-raffine',
]);

interface TdsDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: CocoaProduct | null;
}

export const TdsDownloadModal: React.FC<TdsDownloadModalProps> = ({
  isOpen,
  onClose,
  product,
}) => {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  if (!isOpen || !product) return null;

  const hasOfficialPdf = AVAILABLE_TDS_SLUGS.has(product.slug);

  const isFreeEmailDomain =
    /@(gmail\.com|yahoo\.[a-z]+|hotmail\.[a-z]+|outlook\.[a-z]+|proton\.[a-z]+)$/i.test(email);

  const triggerPdfDownload = () => {
    const a = document.createElement('a');
    a.href = `/api/docs/tds/${product.slug}`;
    a.download = `TDS_${product.slug}_LEB-TIC.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Silent discard for bots
    if (!email || !company) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName: company,
          contactName: name || 'Responsable R&D / Achats',
          contactEmail: email,
          country: 'Non spécifié (Demande TDS Web)',
          destinationPort: hasOfficialPdf
            ? 'Téléchargement Fiche Technique (TDS) PDF'
            : 'Envoi Fiche Technique (TDS) par e-mail',
          requestType: 'sample',
          selectedProductIds: [product.id],
          projectDescription: hasOfficialPdf
            ? `Téléchargement de la fiche technique officielle (TDS PDF) : ${product.name} (${product.id})`
            : `Demande de fiche technique (TDS) : ${product.name} (${product.id})`,
          honeypot: honeypot || '',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setSubmitError(data.message || "Impossible d'envoyer votre demande pour le moment.");
        return;
      }

      setReference(data.reference || null);
      setIsSubmitted(true);

      if (hasOfficialPdf) {
        triggerPdfDownload();
      }
    } catch {
      setSubmitError("Erreur de connexion. Veuillez réessayer ou écrire à commercial@lebtic.ci.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setIsSubmitting(false);
    setSubmitError(null);
    setReference(null);
    setEmail('');
    setCompany('');
    setName('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tds-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#221510]/80 backdrop-blur-xs"
    >
      <div className="bg-[#FFFFFF] border border-[#E4DDD3] rounded-[8px] max-w-xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E4DDD3] bg-[#F8F4EE]">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#221510] text-[#C29958] rounded-[6px]">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <span className="font-mono text-[10px] text-[#C29958] font-bold uppercase tracking-wider block">
                DOCUMENT TECHNIQUE CERTIFIÉ B2B
              </span>
              <h3 id="tds-modal-title" className="font-display text-base font-bold text-[#221510]">
                Fiche Technique (TDS) : {product.name}
              </h3>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="p-1.5 text-[#5D5753] hover:text-[#221510] hover:bg-[#E4DDD3]/50 rounded-[4px] transition-colors cursor-pointer"
            aria-label="Fermer la boîte de dialogue"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-[#F8F4EE] border border-[#E4DDD3] rounded-[6px] p-3 text-xs text-[#4A2C21] space-y-1">
                <div className="flex items-center gap-2 font-bold text-[#221510]">
                  <span className="font-mono text-[10px] bg-[#2E5A36]/10 text-[#2E5A36] px-1.5 py-0.5 rounded-[3px] border border-[#2E5A36]/30 font-bold">
                    QA · B2B PRO
                  </span>
                  <span>Accès Réservé aux Professionnels & Formulateurs R&D</span>
                </div>
                <p className="text-[11px] text-[#5D5753] leading-relaxed">
                  Conformément à nos protocoles qualité, veuillez renseigner vos coordonnées d'entreprise. Vous recevrez le document complet (7 sections Codex & UE) immédiatement.
                </p>
              </div>

              {/* Honeypot anti-spam field */}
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

              <div>
                <label className="block text-xs font-display font-semibold uppercase tracking-wider text-[#4A2C21] mb-1">
                  Société / Raison Sociale <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Chocolaterie Artisanale de Paris SAS"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#FFFFFF] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#C29958]"
                />
              </div>

              <div>
                <label className="block text-xs font-display font-semibold uppercase tracking-wider text-[#4A2C21] mb-1">
                  Nom & Fonction du Contact <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Jean Dupont, Responsable R&D / Achats"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#FFFFFF] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#C29958]"
                />
              </div>

              <div>
                <label className="block text-xs font-display font-semibold uppercase tracking-wider text-[#4A2C21] mb-1">
                  E-mail Professionnel <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="jean.dupont@entreprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#FFFFFF] border border-[#E4DDD3] rounded-[6px] focus:outline-none focus:border-[#C29958]"
                />
                {isFreeEmailDomain && (
                  <div className="flex items-start gap-1.5 mt-1.5 text-[11px] text-[#A0522D] bg-[#F8F4EE] p-2 rounded-[4px] border border-[#E4DDD3]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      Pour accélérer le traitement de vos demandes d'échantillons ou d'audits, nous recommandons une adresse e-mail professionnelle d'entreprise.
                    </span>
                  </div>
                )}
              </div>

              {submitError && (
                <div className="flex items-start gap-2 text-xs text-red-800 bg-red-50 p-3 rounded-[6px] border border-red-200">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 text-xs font-display font-semibold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#b08745]"
                >
                  {hasOfficialPdf ? <Download className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  <span>
                    {isSubmitting
                      ? 'Envoi en cours...'
                      : hasOfficialPdf
                      ? 'Télécharger la Fiche Technique (TDS)'
                      : 'Demander la Fiche Technique (TDS)'}
                  </span>
                </button>
              </div>

              <p className="text-[10px] text-[#5D5753] text-center pt-1">
                {hasOfficialPdf
                  ? 'Le téléchargement du PDF démarre immédiatement après validation du formulaire. Vos données restent confidentielles.'
                  : 'La fiche technique est transmise sur demande par notre équipe commerciale (commercial@lebtic.ci). Vos données restent confidentielles.'}
              </p>
            </form>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 bg-[#2E5A36]/10 text-[#2E5A36] rounded-[8px] flex items-center justify-center mx-auto border border-[#2E5A36]/30">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-lg font-bold text-[#221510]">
                  {hasOfficialPdf ? 'Téléchargement lancé' : 'Demande enregistrée'}
                </h4>
                <p className="text-xs text-[#5D5753] max-w-sm mx-auto">
                  {hasOfficialPdf ? (
                    <>
                      La fiche technique officielle pour <strong>{product.name}</strong> est en cours de téléchargement. Notre équipe reste disponible sur <strong>commercial@lebtic.ci</strong>.
                    </>
                  ) : (
                    <>
                      Votre demande de fiche technique pour <strong>{product.name}</strong> a bien été transmise à notre équipe. Nous vous l'enverrons à <strong>{email}</strong> dans les meilleurs délais.
                    </>
                  )}
                </p>
              </div>

              <div className="bg-[#F8F4EE] border border-[#E4DDD3] rounded-[6px] p-3 text-left font-mono text-[11px] text-[#4A2C21] space-y-1">
                {reference && (
                  <div className="flex justify-between">
                    <span className="text-[#5D5753]">Référence :</span>
                    <span className="font-bold">{reference}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#5D5753]">Produit :</span>
                  <span className="font-bold">{product.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5D5753]">Destinataire :</span>
                  <span>{company}</span>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
                {hasOfficialPdf && (
                  <>
                    <a
                      href={`/api/docs/tds/${product.slug}`}
                      download={`TDS_${product.slug}_LEB-TIC.pdf`}
                      className="px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider text-[#221510] bg-[#C29958] rounded-[6px] hover:bg-[#b08745] transition-colors inline-flex items-center gap-1.5 border border-[#b08745]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Re-télécharger le PDF</span>
                    </a>

                    <a
                      href={`/api/docs/tds/${product.slug}?inline=true`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider text-[#221510] bg-[#FAF7F2] border border-[#E4DDD3] hover:bg-[#E4DDD3] rounded-[6px] transition-colors inline-flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Ouvrir dans le navigateur</span>
                    </a>
                  </>
                )}

                <button
                  onClick={handleReset}
                  className="px-4 py-2 text-xs font-display font-semibold uppercase tracking-wider text-[#221510] bg-[#FAF7F2] border border-[#E4DDD3] hover:bg-[#E4DDD3] rounded-[6px] transition-colors cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
