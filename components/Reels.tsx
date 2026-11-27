import { ReelGallery, ReelIndexLink } from '@/components/ReelGallery';
import { Reveal } from '@/components/Reveal';

export function Reels() {
  return (
    <section id="reels" className="relative scroll-mt-20 overflow-hidden bg-ink py-20 text-paper sm:py-28">
      <div className="grid-fine-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[680px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #8DBBD4 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-8 md:grid-cols-[1fr_0.85fr] md:items-end">
          <Reveal>
            <p className="mono-label mb-5 text-white/40">02 — Reels</p>
            <h2 className="h2 max-w-[14ch]">
              The wash, in nine by <span className="text-lime">sixteen.</span>
            </h2>
          </Reveal>
          <Reveal delay={80} className="md:justify-self-end">
            <p className="max-w-[40ch] text-[14.5px] leading-relaxed text-white/50 md:text-right">
              Three vertical pieces built for Shorts and Reels. Each one is a self-contained WebGL
              scene — tap a card to play it in a phone frame.
            </p>
            <div className="mt-5 hidden md:flex md:justify-end">
              <ReelIndexLink />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-16">
          <ReelGallery />
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
          {[
            { k: 'Native 9:16', v: 'Framed for Shorts, Reels and TikTok without cropping.' },
            { k: 'Screen-record ready', v: 'Controls get out of the way while a piece is playing.' },
            { k: 'Real product motion', v: 'WebGL, not stock footage — the machines are built in 3D.' },
          ].map((item) => (
            <div key={item.k} className="bg-ink px-5 py-5">
              <p className="mono-label text-white/40">{item.k}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-white/60">{item.v}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <ReelIndexLink />
        </div>
      </div>
    </section>
  );
}
