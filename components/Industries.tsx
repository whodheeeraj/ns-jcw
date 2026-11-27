import { industries } from '@/lib/content';
import { ArrowIcon } from '@/components/icons';
import { Reveal } from '@/components/Reveal';

export function Industries() {
  return (
    <section className="border-y border-black/10 bg-paper-2/60 py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="mono-label mb-5">04 — Industries served</p>
            <h2 className="h2 max-w-[16ch]">Built for the people who run fleets.</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[34ch] text-[13.5px] leading-relaxed text-mute">
              A wash system is only as good as its uptime. Every installation starts with the
              depot&apos;s schedule, not the catalogue.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.name} delay={i * 50} className="group bg-paper">
              <a href="#contact" className="flex h-full flex-col justify-between gap-10 p-6 transition-colors hover:bg-white">
                <div className="flex items-start justify-between">
                  <span className="mono-label text-ink/35">{String(i + 1).padStart(2, '0')}</span>
                  <ArrowIcon className="h-4 w-4 -translate-x-1 text-ink/20 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
                <div>
                  <h3 className="text-[19px] font-medium tracking-[-0.02em]">{ind.name}</h3>
                  <p className="mt-1.5 text-[12.5px] text-mute">{ind.note}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
