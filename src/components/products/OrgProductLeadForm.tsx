'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import type { OrgProductConfig } from '@/content/products/types';

const TEAM_SIZE_OPTIONS = ['do 10', '11–50', '51–200', '200+'] as const;

export function OrgProductLeadForm({
  product,
  selectedDeployment,
  onDeploymentChange,
}: {
  product: OrgProductConfig;
  selectedDeployment: string;
  onDeploymentChange: (val: string) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [usersCount, setUsersCount] = useState<string>('11–50');
  const [notes, setNotes] = useState('');
  const [rodoConsent, setRodoConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage('');
    setStatus('submitting');

    try {
      const res = await fetch('/api/products/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug: product.slug,
          formType: 'org',
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          usersCount,
          deploymentModel: selectedDeployment,
          notes: notes.trim(),
          rodoConsent,
          website: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) {
        throw new Error(data.message || 'Nie udało się wysłać zgłoszenia.');
      }
      setStatus('success');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Wystąpił błąd podczas wysyłania formularza. Napisz na hello@finarena.pl.'
      );
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-hair bg-card p-8 sm:p-10 space-y-5 shadow-sm"
      >
        <div className="inline-flex items-center justify-center w-11 h-11 rounded bg-emerald-100 text-emerald-800">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div className="space-y-2">
          <div className="kicker text-emerald-800">Zgłoszenie przyjęte · {product.name}</div>
          <h3 className="text-2xl font-medium text-ink">{product.formSection.thankYouTitle}</h3>
          <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
            {product.formSection.thankYouMessage}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn-ghost text-xs"
        >
          Wyślij kolejne zapytanie
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-hair bg-card p-6 sm:p-8 space-y-5 shadow-sm"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`org-hp-${product.slug}`}>Strona WWW (nie wypełniaj)</label>
        <input
          id={`org-hp-${product.slug}`}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`org-name-${product.slug}`}
            className="block text-xs font-medium text-ink-soft mb-1.5"
          >
            Imię i nazwisko *
          </label>
          <input
            id={`org-name-${product.slug}`}
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="np. Anna Kowalska"
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor={`org-email-${product.slug}`}
            className="block text-xs font-medium text-ink-soft mb-1.5"
          >
            E-mail służbowy *
          </label>
          <input
            id={`org-email-${product.slug}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="anna@twojafirma.pl"
            className="field"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`org-company-${product.slug}`}
            className="block text-xs font-medium text-ink-soft mb-1.5"
          >
            Organizacja / Firma *
          </label>
          <input
            id={`org-company-${product.slug}`}
            type="text"
            required
            minLength={2}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="np. Przykładowa Sp. z o.o."
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor={`org-phone-${product.slug}`}
            className="block text-xs font-medium text-ink-soft mb-1.5"
          >
            Telefon (opcjonalnie)
          </label>
          <input
            id={`org-phone-${product.slug}`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+48 500 000 000"
            className="field"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-hair">
        <div>
          <span className="block text-xs font-medium text-ink-soft mb-2">
            Orientacyjna liczba osób w organizacji *
          </span>
          <div className="grid grid-cols-2 gap-2">
            {TEAM_SIZE_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setUsersCount(opt)}
                className={`px-3 py-2 text-xs font-medium rounded border transition-colors ${
                  usersCount === opt
                    ? 'bg-ink border-ink text-paper'
                    : 'bg-paper border-hair-strong text-ink-soft hover:border-ink'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor={`org-model-${product.slug}`}
            className="block text-xs font-medium text-ink-soft mb-2"
          >
            {product.formSection.deploymentFieldLabel} *
          </label>
          <select
            id={`org-model-${product.slug}`}
            value={selectedDeployment}
            onChange={(e) => onDeploymentChange(e.target.value)}
            className="field"
          >
            {product.formSection.deploymentOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`org-notes-${product.slug}`}
          className="block text-xs font-medium text-ink-soft mb-1.5"
        >
          Kontekst wdrożenia (opcjonalnie)
        </label>
        <textarea
          id={`org-notes-${product.slug}`}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Kilka zdań o zespole, wymaganiach bezpieczeństwa lub procesach, które chcecie objąć."
          className="field min-h-[88px] resize-y"
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer select-none">
        <input
          type="checkbox"
          required
          checked={rodoConsent}
          onChange={(e) => setRodoConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-hair-strong text-accent focus:ring-accent"
        />
        <span className="text-xs text-ink-mute leading-relaxed">
          Wyrażam zgodę na przetwarzanie moich danych osobowych przez Finarena Sp. z o.o. w celu
          kontaktu i przygotowania propozycji wdrożenia zgodnie z{' '}
          <Link href="/polityka-prywatnosci" className="text-accent underline">
            Polityką prywatności Finarena
          </Link>
          . *
        </span>
      </label>

      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="rounded border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
        >
          {errorMessage}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button type="submit" disabled={status === 'submitting'} className="btn-accent disabled:opacity-60">
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Wysyłanie...</span>
            </>
          ) : (
            <>
              <span>{product.formSection.submitLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>

        <div className="flex items-center gap-2 text-xs text-ink-mute">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
          <span>Finarena Sp. z o.o. · hello@finarena.pl</span>
        </div>
      </div>
    </form>
  );
}
