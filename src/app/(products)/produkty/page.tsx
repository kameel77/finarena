import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PageHero, Block } from '@/components/ui/PageHero';
import { ContactSection } from '@/components/sections/ContactSection';
import { getAllProducts } from '@/content/products';

const TITLE = 'Produkty własne Finarena — gotowe do wdrożenia w organizacji';
const DESC =
  'Autorskie aplikacje i systemy Finarena Sp. z o.o. wdrażane w organizacjach: izzyDAY (Enterprise na dedykowanym VPS w UE lub własnym serwerze), Speakeys (macOS, Cloud UE lub BYOK) i TalentPilot (SaaS HR tech).';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/produkty' },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: '/produkty',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: TITLE }],
  },
};

export default function ProductsHubPage() {
  const products = getAllProducts({ includeNoindex: false });

  return (
    <>
      <PageHero
        eyebrow="Produkty własne"
        title={
          <>
            Systemy stworzone na bazie realnych wyzwań.{' '}
            <em className="font-serif italic font-normal text-accent">Gotowe do wdrożenia w Twojej organizacji</em>.
          </>
        }
        lead="Obok projektów dedykowanych tworzymy i rozwijamy własne produkty. Każdy z nich powstawał najpierw z potrzeby naszego zespołu lub realnych wdrożeń, a dziś może zostać uruchomiony w Twojej firmie."
      >
        <a href="#katalog" className="btn-accent">
          Zobacz produkty <ArrowRight className="w-3.5 h-3.5" />
        </a>
        <Link href="/realizacje" className="btn-ghost">
          Zobacz realizacje projektowe
        </Link>
      </PageHero>

      <section id="katalog" className="py-14 md:py-20 border-b border-hair scroll-mt-24">
        <div className="wrap space-y-8">
          <div className="max-w-[62ch]">
            <div className="eyebrow">Katalog produktów</div>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-medium tracking-tight mb-3">
              Trzy produkty, różne obszary organizacji
            </h2>
            <p className="sub">
              Od systemu operacyjnego dla firm i grup spółek, przez głosowe narzędzie AI na macOS, po
              platformę mapowania talentów zespołów.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {products.map((p) => {
              const badges = p.deploymentBadges ?? [];
              return (
                <div
                  key={p.slug}
                  className="bg-card border border-hair rounded p-7 flex flex-col justify-between space-y-6 hover:border-ink/30 hover:shadow-lift transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="chip border-accent/40 text-accent">{p.name}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                        Produkt własny
                      </span>
                    </div>

                    <h3 className="text-[22px] font-medium leading-snug text-ink">
                      {p.tagline || p.name}
                    </h3>

                    <p className="text-[14px] text-ink-soft leading-relaxed">
                      {p.shortDescription}
                    </p>

                    {badges.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {badges.map((b) => (
                          <span key={b} className="chip bg-paper-2/70">
                            {b}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-hair flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/produkty/${p.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent hover:text-accent-hi transition-colors group"
                    >
                      <span>Wdrożenie w organizacji</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    {p.externalUrl && (
                      <a
                        href={p.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[12px] font-mono text-ink-mute hover:text-ink"
                      >
                        <span>
                          {p.externalUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                        </span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Block eyebrow="Porównanie wdrożeń" title="Jak wdrażamy nasze produkty w organizacjach">
        <div className="overflow-x-auto border border-hair bg-card rounded">
          <table className="w-full text-left text-[13.5px]">
            <thead className="bg-paper-2 border-b border-hair font-mono text-[11px] uppercase tracking-wider text-ink-mute">
              <tr>
                <th className="py-3.5 px-5">Produkt</th>
                <th className="py-3.5 px-5">Dla kogo w firmie</th>
                <th className="py-3.5 px-5">Model wdrożenia</th>
                <th className="py-3.5 px-5">Dane i bezpieczeństwo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hair">
              {products.map((p) => (
                <tr key={p.slug} className="align-top hover:bg-paper-2/40 transition-colors">
                  <td className="py-4 px-5 font-semibold text-ink whitespace-nowrap">
                    <Link href={`/produkty/${p.slug}`} className="hover:text-accent">
                      {p.name} →
                    </Link>
                  </td>
                  <td className="py-4 px-5 text-ink-soft leading-relaxed">
                    {p.audienceSummary || p.shortDescription}
                  </td>
                  <td className="py-4 px-5 text-ink-soft leading-relaxed">
                    {p.deploymentSummary || 'Wdrożenie dopasowane do organizacji'}
                  </td>
                  <td className="py-4 px-5 text-ink-mute leading-relaxed">
                    {p.securitySummary || 'Szczegóły w karcie produktu'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>

      <section className="py-14 md:py-20 bg-ink text-paper">
        <div className="wrap grid lg:grid-cols-[1.5fr_1fr] gap-8 items-center">
          <div className="space-y-4">
            <div className="kicker text-accent-hi flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Finarena Build + Finarena Leadership
            </div>
            <h2 className="text-[clamp(26px,3.2vw,38px)] font-medium tracking-tight">
              Nie sprzedajemy samych licencji.{' '}
              <em className="font-serif italic font-normal text-accent-hi">
                Wdrażamy narzędzie razem z procesem i zespołem.
              </em>
            </h2>
            <p className="text-sm sm:text-base text-white/75 max-w-[60ch] leading-relaxed">
              Jeśli organizacja potrzebuje integracji z wewnętrznym ERP, migracji danych, dedykowanego
              serwera albo warsztatu przyjęcia nowego sposobu pracy przez ludzi — łączymy gotowy
              produkt z praktyką zespołów Finarena Build i Leadership.
            </p>
          </div>
          <div className="flex flex-wrap lg:justify-end gap-3">
            <Link href="/build" className="btn-ghost-dark">
              Poznaj Finarena Build
            </Link>
            <Link href="/leadership" className="btn-accent">
              Poznaj Finarena Leadership <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
