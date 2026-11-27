import { sustainability } from '@/lib/content';
import { Reveal } from '@/components/Reveal';

const metrics = [
  { k: 'Water', v: 'Recycle and reuse', accent: '#8DBBD4' },
  { k: 'Energy', v: 'Lower per wash', accent: '#C6D63A' },
  { k: 'Emissions', v: 'Cleaner production', accent: '#2E8B57' },
];

export function Sustainability() {
  return (
    <section id="sustainability" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-black/10" aria-hidden="true" />
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-[1fr_0.85fr] md:items-end">
          <Reveal>
            <p className="mono-label mb-5">06 — Sustainability</p>
            <h2 className="h2 max-w-[16ch]">
              Less water. Less energy. <span className="text-green">Cleaner vehicles.</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[40ch] text-[14.5px] leading-relaxed text-mute md:ml-auto md:text-right">
              A wash machine is a utility bill with a motor. JCW&apos;s goals are eco-friendly
              manufacturing, waste reduction and energy-efficient equipment — measured where it
              matters, at the wash bay.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {sustainability.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <div className="group h-full rounded-2xl border border-black/10 bg-white p-6 transition-colors hover:border-black/20">
                <div className="flex items-center justify-between">
                  <span className="mono-label text-ink/35">{String(i + 1).padStart(2, '0')}</span>
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: ['#8DBBD4', '#C6D63A', '#2E8B57'][i] }}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-8 text-[20px] font-medium tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-mute">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.k} className="flex items-center gap-4 bg-paper px-5 py-4">
                <span className="h-8 w-1 rounded-full" style={{ background: m.accent }} aria-hidden="true" />
                <div>
                  <p className="mono-label text-ink/40">{m.k}</p>
                  <p className="mt-1 text-[13px] font-medium">{m.v}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
