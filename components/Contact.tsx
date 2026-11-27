import { india, japan, site } from '@/lib/content';
import { ArrowIcon } from '@/components/icons';
import { Reveal } from '@/components/Reveal';

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-black/10 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute -right-32 top-1/3 h-80 w-80 rounded-full opacity-[0.08] blur-3xl"
        style={{ background: 'radial-gradient(circle, #1B3F9E 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <Reveal>
          <p className="mono-label mb-6">08 — Contact</p>
          <h2 className="display max-w-[13ch]">
            Let&apos;s see your fleet <span className="text-navy">clean.</span>
          </h2>
          <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-mute">
            Tell us your depot, your fleet size and your water supply. We will recommend the system
            that fits — and tell you honestly if a smaller one will do.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <div className="space-y-3">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center justify-between gap-6 border-b border-black/10 pb-5 transition-colors hover:border-ink"
              >
                <span>
                  <span className="mono-label block text-ink/40">Email the India team</span>
                  <span className="mt-2 block break-all text-[clamp(1.15rem,2.4vw,1.75rem)] font-medium tracking-[-0.025em]">
                    {site.email}
                  </span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-black/15 transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  <ArrowIcon className="h-4 w-4 -rotate-45" />
                </span>
              </a>

              <a
                href={site.phoneHref}
                className="group flex items-center justify-between gap-6 border-b border-black/10 pb-5 transition-colors hover:border-ink"
              >
                <span>
                  <span className="mono-label block text-ink/40">Call</span>
                  <span className="mt-2 block text-[clamp(1.15rem,2.4vw,1.75rem)] font-medium tracking-[-0.025em]">
                    {site.phone}
                  </span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-black/15 transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  <ArrowIcon className="h-4 w-4 -rotate-45" />
                </span>
              </a>
            </div>

            <p className="mt-5 text-[12px] leading-relaxed text-mute">
              For specifications or the e-catalog, mention the vehicle type and site in your email.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <p className="mono-label border-b border-black/10 pb-3 text-ink/40">India</p>
                <p className="mt-4 text-[13.5px] font-medium leading-snug">{india.company}</p>
                <address className="mt-2 text-[12.5px] not-italic leading-[1.7] text-mute">
                  {india.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
              <div>
                <p className="mono-label border-b border-black/10 pb-3 text-ink/40">Japan</p>
                <p className="mt-4 text-[13.5px] font-medium leading-snug">{japan.company}</p>
                <address className="mt-2 text-[12.5px] not-italic leading-[1.7] text-mute">
                  {japan.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <p className="mt-2 text-[12.5px] text-mute">{japan.phone}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
