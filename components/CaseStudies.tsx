import { caseStudies } from '@/lib/content';
import { ArrowIcon } from '@/components/icons';
import { Reveal } from '@/components/Reveal';

export function CaseStudies() {
  return (
    <section className="border-t border-black/10 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
          <Reveal>
            <p className="mono-label mb-5">07 — Installations</p>
            <h2 className="h2 max-w-[15ch]">Real sites, not renderings.</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[38ch] text-[13.5px] leading-relaxed text-mute md:ml-auto md:text-right">
              Bridges, theme parks and high-speed rail. Different constraints, the same engineering
              method: survey the site, then build the machine around it.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={i * 70}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white">
                <div className="relative h-36 overflow-hidden bg-ink">
                  <div className="grid-fine-dark absolute inset-0 opacity-60" aria-hidden="true" />
                  <div
                    className="absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-50"
                    style={{
                      background: [
                        'radial-gradient(80% 120% at 20% 100%, #1B3F9E 0%, transparent 60%)',
                        'radial-gradient(80% 120% at 80% 100%, #C6D63A 0%, transparent 60%)',
                        'radial-gradient(80% 120% at 50% 100%, #D9342B 0%, transparent 60%)',
                      ][i],
                    }}
                    aria-hidden="true"
                  />
                  <span className="absolute left-5 top-4 font-mono text-[10px] tracking-[0.14em] text-white/45">
                    CASE {c.index}
                  </span>
                  <span className="absolute bottom-3 right-4 text-[64px] font-semibold leading-none tracking-[-0.06em] text-white/10">
                    {c.index}
                  </span>
                  <span className="absolute bottom-4 left-5 rounded-full border border-white/20 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/60">
                    {c.place}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[21px] font-medium tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-mute">{c.body}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">
                    <ul className="flex flex-wrap gap-1.5">
                      {c.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-black/10 px-2 py-0.5 text-[10px] text-ink/55"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <ArrowIcon className="h-4 w-4 text-ink/30 transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <figure className="mt-10 grid gap-6 rounded-2xl border border-black/10 bg-paper-2/60 p-7 sm:p-9 md:grid-cols-[1fr_auto] md:items-center">
            <blockquote className="max-w-[62ch] text-[clamp(1.05rem,2vw,1.45rem)] leading-[1.45] tracking-[-0.015em]">
              <span className="text-navy">&ldquo;</span>
              We have been using JCW&apos;s cleaning equipment for several years and have been very
              impressed with its quality and performance. Innovative features and eco-friendly design
              are perfectly aligned with our sustainability goals.
              <span className="text-navy">&rdquo;</span>
            </blockquote>
            <figcaption className="mono-label shrink-0 text-ink/45">
              Fleet customer
              <br />
              <span className="text-ink/30">90+ facilities served</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
