'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, ShieldCheck } from 'lucide-react';
import type { OrgProductConfig } from '@/content/products/types';
import { SpeakeysOrgMockup, TalentPilotOrgMockup } from './OrgProductMockups';
import { OrgProductLeadForm } from './OrgProductLeadForm';

const ANCHORS = [
  { id: 'zastosowanie', label: 'Zastosowanie' },
  { id: 'mozliwosci', label: 'Możliwości' },
  { id: 'wdrozenie-w-firmie', label: 'Modele wdrożenia' },
  { id: 'bezpieczenstwo', label: 'Bezpieczeństwo' },
  { id: 'rollout', label: 'Uruchomienie' },
  { id: 'faq', label: 'FAQ' },
];

export function OrgProductLandingClient({ product }: { product: OrgProductConfig }) {
  const [selectedDeployment, setSelectedDeployment] = useState<string>(
    product.formSection.deploymentOptions[0] || ''
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectModelAndScroll = (modelValue: string) => {
    setSelectedDeployment(modelValue);
    const el = document.getElementById('formularz');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-[74px] bg-paper text-ink">
      {/* Pasek nawigacji pod głównym Headerem Finarena */}
      <div className="sticky top-[74px] z-30 bg-paper/95 backdrop-blur-md border-b border-hair">
        <div className="wrap h-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/produkty"
              className="inline-flex items-center gap-1.5 text-xs text-ink-mute hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Produkty własne</span>
            </Link>
            <span className="text-ink-faint">/</span>
            <span className="text-xs sm:text-sm font-semibold text-ink">{product.name}</span>
          </div>

          <nav aria-label="Sekcje strony produktu" className="hidden lg:flex items-center gap-5 text-xs text-ink-soft">
            {ANCHORS.map((a) => (
              <a key={a.id} href={`#${a.id}`} className="hover:text-accent transition-colors">
                {a.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={product.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-ink-mute hover:text-accent transition-colors px-2.5 py-1 rounded border border-hair-strong"
            >
              <span>{product.externalUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a href="#formularz" className="btn-accent !px-3.5 !py-1.5 text-xs">
              Wdrożenie w firmie <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
        <nav
          aria-label="Sekcje strony produktu (mobile)"
          className="lg:hidden border-t border-hair px-5 py-2 flex items-center gap-4 overflow-x-auto text-[11.5px] text-ink-soft whitespace-nowrap"
        >
          {ANCHORS.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="hover:text-accent transition-colors">
              {a.label}
            </a>
          ))}
        </nav>
      </div>

      {/* 1. HERO PRODUKTOWE */}
      <section className="py-16 md:py-24 border-b border-hair">
        <div className="wrap space-y-12">
          <div className="max-w-[72ch]">
            <div className="eyebrow">{product.hero.eyebrow}</div>
            <h1 className="text-[clamp(32px,4.4vw,56px)] font-medium tracking-tight leading-[1.08] mb-6 balance">
              {product.hero.h1}
            </h1>
            <p className="lede max-w-[60ch] mb-8">{product.hero.lead}</p>

            <div className="flex flex-wrap gap-3 mb-8">
              <a href="#formularz" className="btn-accent">
                {product.hero.primaryCtaLabel} <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={product.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                {product.hero.externalCtaLabel} <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {product.hero.trustFacts.map((fact) => (
                <span
                  key={fact}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-card border border-hair text-xs text-ink-soft"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  {fact}
                </span>
              ))}
            </div>
          </div>

          {/* Interaktywny podgląd produktu */}
          <div>
            {product.slug === 'speakeys' ? <SpeakeysOrgMockup /> : <TalentPilotOrgMockup />}
          </div>
        </div>
      </section>

      {/* 2. ZASTOSOWANIE W ORGANIZACJI */}
      <section id="zastosowanie" className="py-16 md:py-24 bg-paper-2 border-b border-hair scroll-mt-36">
        <div className="wrap space-y-10">
          <div className="max-w-[62ch]">
            <div className="eyebrow">{product.scenarios.eyebrow}</div>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-medium tracking-tight mb-4">
              {product.scenarios.h2}
            </h2>
            <p className="sub">{product.scenarios.intro}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {product.scenarios.items.map((item) => (
              <div key={item.id} className="bg-card border border-hair rounded p-6 md:p-7 space-y-3">
                <div className="kicker text-accent">{item.roleTag}</div>
                <h3 className="text-[20px] font-medium leading-snug">{item.title}</h3>
                <p className="text-[14.5px] text-ink-soft leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ZAKRES FUNKCJI */}
      <section id="mozliwosci" className="py-16 md:py-24 border-b border-hair scroll-mt-36">
        <div className="wrap space-y-10">
          <div className="max-w-[62ch]">
            <div className="eyebrow">{product.modules.eyebrow}</div>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-medium tracking-tight mb-4">
              {product.modules.h2}
            </h2>
            <p className="sub">{product.modules.intro}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-hair border border-hair">
            {product.modules.items.map((mod) => (
              <div key={mod.id} className="bg-card p-6 md:p-7 space-y-3">
                {mod.badge && <span className="chip text-accent border-accent/30">{mod.badge}</span>}
                <h3 className="text-[18px] font-semibold pt-1">{mod.title}</h3>
                <p className="text-[14px] text-ink-mute leading-relaxed">{mod.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MODELE WDROŻENIA W ORGANIZACJI */}
      <section id="wdrozenie-w-firmie" className="py-16 md:py-24 bg-paper-2 border-b border-hair scroll-mt-36">
        <div className="wrap space-y-10">
          <div className="max-w-[62ch]">
            <div className="eyebrow">{product.deployments.eyebrow}</div>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-medium tracking-tight mb-4">
              {product.deployments.h2}
            </h2>
            <p className="sub">{product.deployments.intro}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {product.deployments.options.map((opt) => (
              <div
                key={opt.id}
                className={`rounded p-6 md:p-8 border flex flex-col justify-between space-y-6 ${
                  opt.featured
                    ? 'bg-ink text-paper border-ink shadow-lift'
                    : 'bg-card text-ink border-hair'
                }`}
              >
                <div className="space-y-4">
                  <span
                    className={`inline-block font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded ${
                      opt.featured ? 'bg-white/10 text-accent-hi' : 'bg-accent-soft text-accent'
                    }`}
                  >
                    {opt.badge}
                  </span>
                  <h3 className="text-[22px] font-medium">{opt.name}</h3>
                  <p className={`text-[13.5px] leading-relaxed ${opt.featured ? 'text-white/75' : 'text-ink-soft'}`}>
                    {opt.forWhom}
                  </p>
                  <ul className="space-y-2.5 pt-2 border-t border-current/10 text-[13.5px]">
                    {opt.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            opt.featured ? 'text-accent-hi' : 'text-accent'
                          }`}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => selectModelAndScroll(opt.formOptionValue)}
                  className={opt.featured ? 'btn-accent w-full justify-center' : 'btn-primary w-full justify-center'}
                >
                  {opt.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-ink-mute text-center">
            {product.deployments.pricingNote}
          </p>
        </div>
      </section>

      {/* 5. BEZPIECZEŃSTWO I PRYWATNOŚĆ (CIEMNA SEKCJA) */}
      <section id="bezpieczenstwo" className="py-16 md:py-24 bg-ink text-paper border-b border-white/10 scroll-mt-36">
        <div className="wrap space-y-10">
          <div className="max-w-[62ch]">
            <div className="kicker text-accent-hi mb-4 flex items-center gap-3 before:content-[''] before:w-[22px] before:h-px before:bg-accent-hi">
              {product.security.eyebrow}
            </div>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-medium tracking-tight mb-4">
              {product.security.h2}
            </h2>
            <p className="text-[16px] text-white/75 leading-relaxed">{product.security.intro}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {product.security.points.map((pt, i) => (
              <div key={pt.id} className="rounded border border-white/10 bg-white/[0.03] p-6 space-y-2.5">
                <span className="font-mono text-[11px] text-accent-hi">0{i + 1}</span>
                <h3 className="text-[18px] font-medium text-white">{pt.title}</h3>
                <p className="text-[14px] text-white/75 leading-relaxed">{pt.description}</p>
              </div>
            ))}
          </div>

          <div className="rounded border border-white/15 bg-white/[0.04] p-5 flex items-start gap-3 text-xs sm:text-sm text-white/80">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{product.security.rodoNote}</p>
          </div>
        </div>
      </section>

      {/* 6. URUCHOMIENIE W 4 KROKACH */}
      <section id="rollout" className="py-16 md:py-24 border-b border-hair scroll-mt-36">
        <div className="wrap space-y-10">
          <div className="max-w-[62ch]">
            <div className="eyebrow">{product.rollout.eyebrow}</div>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-medium tracking-tight mb-4">
              {product.rollout.h2}
            </h2>
            <p className="sub">{product.rollout.intro}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {product.rollout.steps.map((st) => (
              <div key={st.step} className="bg-card border border-hair rounded p-6 space-y-3">
                <span className="chip text-accent border-accent/30">{st.step}</span>
                <h3 className="text-[17px] font-semibold leading-snug">{st.title}</h3>
                <p className="text-[13.5px] text-ink-mute leading-relaxed">{st.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FORMULARZ + FAQ + LINK DO CASE STUDY */}
      <section id="formularz" className="py-16 md:py-24 bg-paper-2 border-b border-hair scroll-mt-36">
        <div className="wrap grid lg:grid-cols-[1fr_1.15fr] gap-12 items-start">
          <div className="space-y-8">
            <div>
              <div className="eyebrow">{product.formSection.eyebrow}</div>
              <h2 className="text-[clamp(28px,3.2vw,40px)] font-medium tracking-tight mb-4">
                {product.formSection.h2}
              </h2>
              <p className="sub">{product.formSection.intro}</p>
            </div>

            {product.caseStudySlug && (
              <div className="bg-card border border-hair rounded p-5 space-y-2">
                <div className="kicker text-ink-faint">Kulisy projektu</div>
                <p className="text-sm text-ink-soft">
                  Chcesz zobaczyć, dlaczego zbudowaliśmy {product.name} w ten sposób i jakie decyzje
                  podjęliśmy po drodze?
                </p>
                <Link
                  href={`/realizacje/${product.caseStudySlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hi"
                >
                  Zobacz case study w /realizacje <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            <div id="faq" className="space-y-3 scroll-mt-36">
              <div className="kicker text-ink-faint">{product.faq.eyebrow}</div>
              <h3 className="text-xl font-medium">{product.faq.h2}</h3>
              <div className="divide-y divide-hair border border-hair bg-card rounded overflow-hidden">
                {product.faq.items.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-paper-2/50 transition-colors"
                      >
                        <span className="text-sm font-medium text-ink">{item.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-ink-mute shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-accent' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-ink-soft leading-relaxed border-t border-hair/60 pt-3">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {product.footnote && (
              <p className="text-[11.5px] text-ink-faint leading-relaxed">{product.footnote}</p>
            )}
          </div>

          <OrgProductLeadForm
            product={product}
            selectedDeployment={selectedDeployment}
            onDeploymentChange={setSelectedDeployment}
          />
        </div>
      </section>

      {/* CTA KOŃCOWE */}
      <section className="py-16 md:py-20 bg-ink text-paper">
        <div className="wrap max-w-3xl text-center space-y-5">
          <h2 className="text-[clamp(26px,3.2vw,40px)] font-medium tracking-tight">
            {product.finalCta.h2}
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            {product.finalCta.subtitle}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a href="#formularz" className="btn-accent">
              {product.finalCta.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link href="/produkty" className="btn-ghost-dark">
              Zobacz wszystkie produkty
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
