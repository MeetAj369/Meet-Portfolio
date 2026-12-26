import React from 'react';
import { Globe, ShoppingCart, Database, Cpu, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import SectionTitle from '../../common/SectionTitle/SectionTitle';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import { handleSpotlightMove, handleSpotlightLeave } from '../../../hooks/useCardSpotlight';
import { scrollToSection } from '../../../utils/helpers';
import styles from './WhatIBuild.module.css';

const BUILD_PILLARS = [
  {
    id: 'web-apps',
    title: 'Web Applications',
    tag: 'Frontend & Full-Stack',
    icon: Globe,
    description: 'Responsive single-page apps with clean component structure, offline PWA caching, and straightforward navigation.',
    capabilities: [
      'React 19, Next.js 16, Vite & offline-first PWA apps',
      'Light/dark theming, keyboard navigation & command palettes',
      'Mobile-first layouts tested across phones and desktops',
      'JWT sessions, service workers & clean API routing'
    ],
    proofProject: 'OmniBridge, HP Expense Tracker & GenOS',
    proofTarget: 'projects',
    tech: ['React 19', 'Next.js 16', 'TypeScript', 'Tailwind CSS 4', 'Vite']
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce & Retail Systems',
    tag: 'Commerce & POS Billing',
    icon: ShoppingCart,
    description: 'Complete digital commerce portals featuring flagship product catalogs, checkout workflows, payment simulations, and automated GST billing.',
    capabilities: [
      '25+ product catalog with dynamic hardware specs filtering',
      'Interactive cart & express checkout (COD, UPI QR, Card)',
      'Automated printable PDF tax invoice generation (FPDF)',
      'Real-time inventory reconciliation & low-stock alerts'
    ],
    proofProject: 'HP Mobile Store',
    proofTarget: 'projects',
    tech: ['PHP (OOP)', 'MySQL (7 Tables)', 'FPDF Engine', 'JavaScript', 'CSS3']
  },
  {
    id: 'database-systems',
    title: 'Database & Internal Tools',
    tag: 'Schemas & Dashboards',
    icon: Database,
    description: 'Structured relational and document schemas, ticket workflows, asset tracking, and role-based dashboards.',
    capabilities: [
      'Normalized 3NF schemas in PostgreSQL & MySQL (up to 18 tables)',
      'Digital asset passports with QR codes and printable PDFs',
      '5-stage IT support ticket tracking with audit logs',
      'Written Down Value (WDV) depreciation calculations'
    ],
    proofProject: 'HP TechPulse & CareerSync',
    proofTarget: 'projects',
    tech: ['PostgreSQL', 'MySQL', 'SQLAlchemy', 'PDO', 'Relational Schemas']
  },
  {
    id: 'automation-python',
    title: 'Automation & Python Tools',
    tag: 'APIs & AI Integration',
    icon: Cpu,
    description: 'REST APIs, streaming responses, LLM integrations, and automated PDF/Word exports.',
    capabilities: [
      'Node.js + Express & Python FastAPI microservices with SSE streaming',
      'Hybrid Gemini/Claude LLM orchestration & vector RAG fallbacks',
      'MongoDB $facet analytics, 6D DNA radar scoring & automated Word/PDF exports',
      'Zod request validation, Helmet security & multi-tier AI routing'
    ],
    proofProject: 'GenOS, HP Expense Tracker & CareerSync',
    proofTarget: 'projects',
    tech: ['Node.js / Express', 'MongoDB', 'FastAPI', 'Gemini / Claude AI', 'SSE']
  }
];

const WhatIBuild = () => {
  const revealRef = useScrollReveal({ children: true });

  return (
    <section id="what-i-build" className={styles.section} ref={revealRef}>
      <div className="container">
        <SectionTitle
          title="What I Build"
          subtitle="The kinds of web apps, APIs, and data tools I work on most."
        />

        <div className={styles.pillarsGrid}>
          {BUILD_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className={`${styles.pillarCard} spotlight-surface reveal stagger-${idx + 1}`}
                onMouseMove={handleSpotlightMove}
                onMouseLeave={handleSpotlightLeave}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.iconWrap}>
                    <Icon size={24} />
                  </div>
                  <span className={styles.cardTag}>{pillar.tag}</span>
                </div>

                <h3 className={styles.cardTitle}>{pillar.title}</h3>
                <p className={styles.cardDesc}>{pillar.description}</p>

                <div className={styles.capabilitiesList}>
                  {pillar.capabilities.map((cap, i) => (
                    <div key={i} className={styles.capabilityItem}>
                      <CheckCircle2 size={15} className={styles.checkIcon} />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.techPills}>
                    {pillar.tech.map((t, i) => (
                      <span key={i} className={styles.techPill}>{t}</span>
                    ))}
                  </div>

                  <button
                    onClick={() => scrollToSection(pillar.proofTarget)}
                    className={styles.proofLink}
                    title={`View ${pillar.proofProject} in Projects`}
                  >
                    <span>{pillar.proofProject}</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatIBuild;
