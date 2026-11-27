import { products } from '@/lib/content';
import { ArrowIcon, productIcons } from '@/components/icons';
import { Reveal } from '@/components/Reveal';

const accentHex: Record<string, string> = {
  navy: '#1B3F9E',
  red: '#D9342B',
  orange: '#E8892B',
  green: '#2E8B57',
  water: '#8DBBD4',
  lime: '#C6D63A',
};

export function Products() {
  return (
    <section id="products" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
          <Reveal>
            <p className="mono-label mb-5">01 — Products</p>
            <h2 className="h2 max-w-[16ch]">A washing system for everything that moves.</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[42ch] text-[15px] leading-relaxed text-mute md:ml-auto md:text-right">
              From a 16-car Shinkansen to a city taxi, one maker designs, builds and supports every
              machine. Six families, one engineering standard.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-14 border-b border-black/10">
        {products.map((p, i) => {
          const Icon = productIcons[p.icon];
          return (
            <article
              key={p.id}
              className="group relative border-t border-black/10 transition-colors duration-300 hover:bg-ink"
            >
              <a
                href={p.id === 'catalog' ? '#contact' : '#contact'}
                className="container-x grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-4 py-7 md:grid-cols-[56px_minmax(0,1.02fr)_minmax(0,0.98fr)_auto] md:items-center md:py-9"
              >
                <div className="flex items-center gap-3 md:block">
                  <span
                    className="mono-label block text-ink/40 transition-colors group-hover:text-white/35"
                    aria-hidden="true"
                  >
                    {p.index}
                  </span>
                  <span
                    className="mt-3 hidden h-8 w-[2px] rounded-full md:block"
                    style={{ background: accentHex[p.accent], opacity: 0.8 }}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="text-[26px] font-medium leading-none tracking-[-0.03em] transition-colors group-hover:text-paper md:text-[34px]">
                    {p.name}
                  </h3>
                  <p className="mt-2.5 max-w-[48ch] text-[13px] leading-[1.55] text-mute transition-colors group-hover:text-white/45 md:text-[13.5px]">
                    {p.blurb}
                  </p>
                </div>

                <ul className="col-start-2 flex flex-wrap gap-1.5 md:col-start-3">
                  {p.models.map((m) => (
                    <li
                      key={m}
                      className="rounded-full border border-black/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink/60 transition-colors group-hover:border-white/15 group-hover:text-white/50"
                    >
                      {m}
                    </li>
                  ))}
                </ul>

                <div className="col-start-2 flex items-center justify-between gap-6 md:col-start-4 md:justify-end">
                  <Icon className="h-6 w-6 text-ink/25 transition-colors group-hover:text-white/60" />
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-black/10 transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </article>
          );
        })}
      </div>

      <div className="container-x mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12.5px] text-mute">
          Specifications, utilities and site requirements available on request.
        </p>
        <a href="#contact" className="mono-label flex items-center gap-2 text-ink hover:text-navy">
          Download e-catalog <ArrowIcon className="h-3 w-3" />
        </a>
      </div>
    </section>
  );
}
