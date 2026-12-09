import React from 'react';
import { ArrowRight, CheckCircle2, Shield, Cpu, Network, Code2, Wrench } from 'lucide-react';

interface TechnologiesViewProps {
  onNavigate: (view: string, productId?: string, options?: { contactType?: string }) => void;
}

const TECH_PILLARS = [
  {
    code: 'TIC · 01',
    title: 'Conseil & Stratégie Numérique',
    summary:
      "Accompagnement des directions générales et DSI dans l'alignement de leurs systèmes d'information avec leurs objectifs opérationnels.",
    deliverables: [
      'Audit de maturité numérique et cartographie applicative',
      'Schéma directeur informatique et choix d’architecture',
      'Assistance à maîtrise d’ouvrage (AMOA) et cahiers des charges',
    ],
    icon: Cpu,
  },
  {
    code: 'TIC · 02',
    title: 'Ingénierie Informatique & Développement',
    summary:
      'Conception et développement de solutions logicielles sur mesure adaptées aux processus métiers des entreprises.',
    deliverables: [
      'Applications web et portails B2B / B2C sécurisés',
      'Interconnexion d’API, outils de gestion interne et automatisation',
      'Tests automatisés, documentation technique et déploiement continu',
    ],
    icon: Code2,
  },
  {
    code: 'TIC · 03',
    title: 'Infrastructures Technologiques',
    summary:
      'Mise en place, modernisation et sécurisation des socles réseaux, systèmes et environnements cloud ou sur site.',
    deliverables: [
      'Architecture réseaux d’entreprise, segmentation et haute disponibilité',
      'Administration systèmes, virtualisation et hébergement hybride',
      'Plans de sauvegarde et continuité d’activité (PCA / PRA)',
    ],
    icon: Network,
  },
  {
    code: 'TIC · 04',
    title: 'Cybersécurité & Protection des Systèmes',
    summary:
      'Prévention des risques numériques, sécurisation des applications et protection des actifs informationnels critiques.',
    deliverables: [
      'Revues de sécurité applicative (OWASP) et durcissement serveur',
      'Contrôles d’accès, gestion des identités et chiffrement des flux',
      'Sensibilisation des équipes et bonnes pratiques de gouvernance',
    ],
    icon: Shield,
  },
  {
    code: 'TIC · 05',
    title: 'Support & Évolution des Solutions',
    summary:
      'Accompagnement durable après mise en service pour garantir la disponibilité et l’évolution fonctionnelle des outils déployés.',
    deliverables: [
      'Maintenance corrective et évolutive des plateformes déployées',
      'Supervision technique et suivi des performances applicatives',
      'Formation des équipes internes et transfert de compétences',
    ],
    icon: Wrench,
  },
];

const DELIVERY_STEPS = [
  { step: '01', name: 'Diagnostic', desc: 'Analyse des besoins métiers, contraintes terrain et niveau de sécurité.' },
  { step: '02', name: 'Architecture', desc: 'Conception technique, choix technologiques et plan de déploiement.' },
  { step: '03', name: 'Réalisation', desc: 'Développement itératif, intégration des infrastructures et tests.' },
  { step: '04', name: 'Sécurisation & Suivi', desc: 'Vérification sécurité, mise en production et maintenance évolutive.' },
];

export const TechnologiesView: React.FC<TechnologiesViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-14">
      {/* 1. Bandeau Hero du Pôle Technologies (Charte Ardoise / Bleu Acier sans néon) */}
      <section className="bg-[#0F172A] text-[#F8FAFC] rounded-[8px] border border-[#1E3A5F] p-6 sm:p-10 lg:p-14 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1E3A5F]/60 border border-[#334155] rounded-[4px] text-xs font-mono text-[#E2E8F0] uppercase tracking-wider">
          <span>PÔLE TECHNOLOGIES · LEB-TIC SARL</span>
        </div>

        <div className="max-w-3xl space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFFFFF] leading-[1.15]">
            Conseil, ingénierie informatique, infrastructures et cybersécurité
          </h1>
          <p className="font-body text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
            LEB-TIC SARL accompagne les entreprises et institutions dans la conception, la sécurisation et l'exploitation de leurs systèmes numériques et infrastructures technologiques.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('contact', undefined, { contactType: 'tech_project' })}
            className="min-h-[44px] px-6 py-3.5 text-xs font-display font-bold uppercase tracking-wider text-[#0F172A] bg-[#F8FAFC] hover:bg-[#E2E8F0] rounded-[6px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Discuter de votre projet informatique</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('partenariats')}
            className="min-h-[44px] px-6 py-3.5 text-xs font-display font-semibold uppercase tracking-wider text-[#F8FAFC] bg-[#1E3A5F] hover:bg-[#284B7A] border border-[#475569] rounded-[6px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Partenariats technologiques</span>
          </button>
        </div>
      </section>

      {/* 2. Les 5 Domaines d'Intervention TIC */}
      <section className="space-y-6">
        <div className="border-b border-[#E4DDD3] pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#1E3A5F] uppercase tracking-wider font-bold">
              EXPERTISES NUMÉRIQUES B2B
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
              Domaines d'Intervention Technologique
            </h2>
          </div>
          <p className="font-body text-xs text-[#57534E] max-w-md">
            Des prestations structurées pour répondre aux enjeux de fiabilité, de sécurité et de performance des organisations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.code}
                className="bg-[#FFFFFF] border border-[#E4DDD3] hover:border-[#1E3A5F] rounded-[8px] p-6 space-y-4 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E4DDD3]/70 pb-2.5">
                    <span className="font-mono text-xs font-bold text-[#1E3A5F] bg-[#F4F7FA] border border-[#CBD5E1] px-2.5 py-0.5 rounded-[4px]">
                      {pillar.code}
                    </span>
                    <Icon className="w-4 h-4 text-[#1E3A5F]" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>

                  <p className="font-body text-xs text-[#4f4541] leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-3 border-t border-[#E4DDD3]/70 text-xs text-[#1E293B]">
                  {pillar.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Méthodologie de Déploiement en 4 Étapes */}
      <section className="bg-[#F4F7FA] border border-[#CBD5E1] rounded-[8px] p-6 sm:p-8 space-y-6">
        <div className="border-b border-[#CBD5E1] pb-4">
          <span className="font-mono text-xs text-[#1E3A5F] uppercase tracking-wider font-bold">
            APPROCHE PROJET
          </span>
          <h2 className="font-display text-2xl font-bold text-[#0F172A] mt-1">
            Méthodologie d'Accompagnement
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DELIVERY_STEPS.map((item) => (
            <div key={item.step} className="bg-[#FFFFFF] border border-[#CBD5E1] rounded-[8px] p-5 space-y-2">
              <span className="font-mono text-xs font-bold text-[#1E3A5F]">ÉTAPE {item.step}</span>
              <h3 className="font-display text-base font-bold text-[#0F172A]">{item.name}</h3>
              <p className="font-body text-xs text-[#4f4541] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#CBD5E1]">
          <p className="font-body text-xs sm:text-sm text-[#334155]">
            Vous avez un besoin en ingénierie logicielle, infrastructure ou audit de cybersécurité ?
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact', undefined, { contactType: 'tech_project' })}
            className="min-h-[44px] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#FFFFFF] bg-[#1E3A5F] hover:bg-[#0F172A] rounded-[6px] inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <span>Soumettre un cahier des charges</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
