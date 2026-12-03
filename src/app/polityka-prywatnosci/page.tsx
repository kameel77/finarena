import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Polityka prywatności i RODO',
  description:
    'Informacje o przetwarzaniu danych osobowych (RODO) przez Finarena Sp. z o.o. dla serwisu finarena.pl oraz stron produktów (izzyDAY, Speakeys, TalentPilot).',
  alternates: { canonical: '/polityka-prywatnosci' },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-28 pb-20">
      <div className="wrap max-w-3xl space-y-6 text-ink">
        <div className="kicker text-accent">Finarena Sp. z o.o. · RODO</div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Polityka prywatności i ochrona danych osobowych
        </h1>
        <p className="text-ink-soft text-base leading-relaxed">
          Administratorem danych osobowych przekazywanych za pośrednictwem formularzy kontaktowych i
          produktowych w domenie <strong>finarena.pl</strong> (w tym na podstronach produktów{' '}
          <strong>izzyDAY</strong>, <strong>Speakeys</strong> i <strong>TalentPilot</strong>) jest{' '}
          <strong>Finarena Sp. z o.o.</strong> z siedzibą w Warszawie (ul. Alternatywy 7/135, 02-775
          Warszawa).
        </p>

        <div className="space-y-3 pt-2">
          <h2 className="text-xl font-semibold">1. Cel i podstawa przetwarzania danych</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            Dane podane w formularzu (imię, służbowy adres e-mail, numer telefonu, nazwa firmy lub
            grupy oraz parametry zapytania) przetwarzamy wyłącznie w celu udzielenia odpowiedzi na
            przesłane zapytanie, przeprowadzenia prezentacji produktu lub wdrożenia pilotażowego
            (art. 6 ust. 1 lit. a oraz lit. b/f RODO).
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h2 className="text-xl font-semibold">2. Przetwarzanie i lokalizacja danych z formularzy finarena.pl</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            Dane przekazywane za pośrednictwem formularzy kontaktowych i produktowych w domenie{' '}
            <strong>finarena.pl</strong> są przesyłane pocztą elektroniczną (SMTP Gmail / Google)
            na adres <strong>hello@finarena.pl</strong> i przetwarzane zgodnie z przepisami RODO.
            Szczegółowe zasady lokalizacji i przetwarzania danych dla poszczególnych produktów (w
            tym wybór regionu UE lub własnego dostawcy AI oraz umowy powierzenia z art. 28 RODO
            przy wdrożeniach Enterprise) określamy w dokumentacji każdego produktu oraz w umowie
            wdrożeniowej z klientem.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h2 className="text-xl font-semibold">3. Prawa osób, których dane dotyczą</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            Każdej osobie przysługuje prawo dostępu do swoich danych, ich sprostowania, usunięcia,
            ograniczenia przetwarzania, przenoszenia danych oraz wycofania zgody w dowolnym
            momencie. W sprawach dotyczących ochrony danych osobowych skontaktuj się z nami pod
            adresem:{' '}
            <a href="mailto:hello@finarena.pl" className="text-accent underline">
              hello@finarena.pl
            </a>
            .
          </p>
        </div>

        <div className="pt-4 flex flex-wrap gap-3">
          <Link href="/produkty" className="btn-primary">
            Zobacz produkty własne
          </Link>
          <Link href="/" className="btn-ghost">
            Strona główna
          </Link>
        </div>
      </div>
    </section>
  );
}
