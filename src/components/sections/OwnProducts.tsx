import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import SpotlightCard from '@/components/react-bits/SpotlightCard/SpotlightCard';
import { getAllProducts } from '@/content/products';

export function OwnProducts() {
  const products = getAllProducts({ includeNoindex: false });

  return (
    <section id="produkty" className="py-[110px] bg-paper">
      <div className="wrap">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-[58ch]">
            <div className="eyebrow">Produkty własne</div>
            <h2 className="text-[clamp(30px,3.7vw,46px)] mb-4 font-medium tracking-tight">
              Gotowe systemy, które{' '}
              <em className="font-serif italic font-normal text-accent">wdrażamy w organizacjach</em>.
            </h2>
            <p className="sub">
              Obok projektów budowanych na zamówienie rozwijamy własne produkty. Każdy z nich możesz
              uruchomić w swojej firmie: od pilotażu zespołu po wdrożenie Enterprise z integracją
              procesów.
            </p>
          </div>

          <Link
            href="/produkty"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-accent hover:text-accent-hi transition-colors shrink-0 group"
          >
            <span>Porównaj wszystkie produkty</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal className="grid lg:grid-cols-3 gap-5">
          <>
            {products.map((p) => (
              <SpotlightCard
                key={p.slug}
                theme="light"
                spotlightColor="rgba(194, 74, 38, 0.14)"
                intensity={0.5}
                className="!bg-card !border-hair rounded p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-lift hover:border-ink/25"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-accent-soft text-accent border border-accent/20">
                      Produkt własny
                    </span>
                    {p.externalUrl && (
                      <a
                        href={p.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11.5px] font-mono text-ink-faint hover:text-ink transition-colors"
                      >
                        {p.externalUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <div>
                    <h3 className="text-[24px] font-medium tracking-tight text-ink mb-2">{p.name}</h3>
                    <p className="text-[14px] text-ink-soft leading-relaxed">{p.shortDescription}</p>
                  </div>

                  {p.deploymentBadges && p.deploymentBadges.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.deploymentBadges.slice(0, 3).map((b) => (
                        <span key={b} className="chip bg-paper-2/60">
                          {b}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-5 mt-6 border-t border-hair/70">
                  <Link
                    href={`/produkty/${p.slug}`}
                    className="inline-flex items-center gap-2 text-[13.5px] font-medium text-accent hover:text-accent-hi transition-colors group"
                  >
                    <span>Zobacz wdrożenie w organizacji</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </>
        </Reveal>
      </div>
    </section>
  );
}
