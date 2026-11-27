import { india, site } from '@/lib/content';
import { ArrowIcon } from '@/components/icons';
import { Reveal } from '@/components/Reveal';

const checks = [
  'Site visit and utility survey',
  'System sizing for your fleet and land',
  'Installation, training and service',
];

export function India() {
  return (
    <section id="india" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-ink text-paper">
            <div className="grid-fine-dark pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #1B3F9E 0%, transparent 70%)' }}
              aria-hidden="true"
            />

            <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:p-14">
              <div>
                <p className="mono-label text-white/40">05 — India</p>
                <h2 className="h2 mt-5 max-w-[16ch]">
                  Made in Tokyo.
                  <br />
                  Supported in <span className="text-lime">India.</span>
                </h2>
                <p className="mt-6 max-w-[46ch] text-[14.5px] leading-relaxed text-white/55">
                  Nihon Sharyou Senjouki India brings Japanese washing technology to Indian
                  railways, depots and fleets — with a team on the ground in Gurugram, not a
                  distributor with a catalogue.
                </p>

                <ul className="mt-8 space-y-3">
                  {checks.map((c) => (
                    <li key={c} className="flex items-start gap-3 text-[13.5px] text-white/80">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-lime/60 text-lime">
                        <svg viewBox="0 0 10 10" className="h-2 w-2" aria-hidden="true">
                          <path d="M1.5 5.2l2.2 2.2L8.5 2.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="group inline-flex items-center gap-3 rounded-full bg-paper px-5 py-3 text-[13px] font-medium text-ink transition-transform hover:-translate-y-0.5"
                  >
                    Start a conversation
                    <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-[13px] font-medium text-paper/80 transition-colors hover:border-white/50 hover:text-paper"
                  >
                    {site.phone}
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <p className="mono-label text-white/35">India office</p>
                    <p className="font-mono text-[9.5px] tracking-[0.1em] text-lime/70">28.45°N 77.03°E</p>
                  </div>
                  <p className="mt-4 text-[14px] font-medium leading-snug">{india.company}</p>
                  <address className="mt-3 text-[12.5px] not-italic leading-[1.7] text-white/50">
                    {india.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div className="space-y-2 border-t border-white/10 pt-5">
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center justify-between gap-3 text-[12.5px] text-white/70 transition-colors hover:text-lime"
                  >
                    {site.email}
                    <ArrowIcon className="h-3 w-3 -rotate-45" />
                  </a>
                  <a
                    href={site.phoneHref}
                    className="flex items-center justify-between gap-3 text-[12.5px] text-white/70 transition-colors hover:text-lime"
                  >
                    {site.phone}
                    <ArrowIcon className="h-3 w-3 -rotate-45" />
                  </a>
                </div>

                <div className="relative h-24 overflow-hidden rounded-xl border border-white/10">
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle, rgba(255,255,255,0.35) 1px, transparent 1px)',
                      backgroundSize: '12px 12px',
                    }}
                    aria-hidden="true"
                  />
                  <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_0_6px_rgba(198,214,58,0.18)]" />
                  <span className="absolute bottom-2 left-3 font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">
                    Gurugram, Haryana
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
