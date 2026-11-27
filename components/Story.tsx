import { timeline } from '@/lib/content';
import { Reveal } from '@/components/Reveal';

export function Story() {
  return (
    <section id="story" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
          <Reveal>
            <p className="mono-label mb-5">03 — Story</p>
            <h2 className="h2 max-w-[17ch]">Seventy-nine years of getting dirt off.</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[42ch] text-[15px] leading-relaxed text-mute md:ml-auto md:text-right">
              Nihon Sharyou Senjouki began in 1947 and built Japan&apos;s first car wash machine.
              Design, manufacturing and sales stay under one roof, so what customers tell us goes
              straight into the next machine.
            </p>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-8 border-t border-black/10 pt-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {timeline.map((item, i) => (
            <Reveal as="li" key={item.year} delay={i * 70} className="relative">
              <span
                className="absolute -top-[33px] left-0 h-1.5 w-1.5 rounded-full"
                style={{ background: i === timeline.length - 1 ? '#C6D63A' : '#0E0E10' }}
                aria-hidden="true"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="mt-3 text-[30px] font-semibold leading-none tracking-[-0.04em]">
                {item.year}
              </p>
              <p className="mt-3 text-[14px] font-medium leading-snug">{item.title}</p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-mute">{item.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={80}>
          <figure className="mt-16 grid overflow-hidden rounded-[26px] bg-navy text-paper md:grid-cols-[1.15fr_0.85fr]">
            <div className="relative p-7 sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
                aria-hidden="true"
              />
              <p className="mono-label relative text-white/50">Made in JCW</p>
              <blockquote className="relative mt-6 max-w-[15ch] text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                Dream big.
                <br />
                <span className="text-lime">Inspiring</span> solutions.
              </blockquote>
              <figcaption className="relative mt-8 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/10 font-mono text-[10px]">
                  NM
                </span>
                <span className="text-[12.5px] leading-tight text-white/70">
                  Naohiro Masuda
                  <br />
                  <span className="text-white/40">Representative Director and President</span>
                </span>
              </figcaption>
            </div>
            <div className="relative flex flex-col justify-between gap-8 border-t border-white/15 p-7 sm:p-10 md:border-l md:border-t-0">
              <p className="text-[14.5px] leading-relaxed text-white/70">
                As a pioneer of car wash machines, JCW has incorporated customer feedback through an
                integrated system of design, manufacturing and sales since its foundation — so the
                products keep evolving with the people who run them.
              </p>
              <dl className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="mono-label text-white/40">Founded</dt>
                  <dd className="mt-2 text-[24px] font-semibold tracking-[-0.03em]">1947</dd>
                </div>
                <div>
                  <dt className="mono-label text-white/40">Head office</dt>
                  <dd className="mt-2 text-[13px] leading-snug text-white/80">
                    Edogawa-ku,
                    <br />
                    Tokyo
                  </dd>
                </div>
              </dl>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
