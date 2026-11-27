import { stats } from '@/lib/content';

function HeroDiagram() {
  return (
    <div className="relative overflow-hidden rounded-[26px] bg-ink p-5 text-paper sm:p-6">
      <div className="grid-fine-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #C6D63A 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between">
        <p className="mono-label text-white/40">Fig. 01 — Train wash</p>
        <p className="mono-label flex items-center gap-1.5 text-lime">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" />
          In service
        </p>
      </div>

      <svg
        viewBox="0 0 520 470"
        className="relative mt-3 w-full"
        role="img"
        aria-label="Technical elevation of a train passing through a movable gantry wash system"
      >
        <defs>
          <linearGradient id="trainBody" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#1B3F9E" />
            <stop offset="100%" stopColor="#274FB8" />
          </linearGradient>
          <linearGradient id="glass" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#8DBBD4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8DBBD4" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* dimension line */}
        <g stroke="rgba(245,245,247,0.22)" strokeWidth="0.75">
          <line x1="36" y1="52" x2="36" y2="100" />
          <line x1="330" y1="52" x2="330" y2="100" />
          <line x1="36" y1="56" x2="330" y2="56" />
        </g>
        <text
          x="183"
          y="45"
          textAnchor="middle"
          fill="rgba(245,245,247,0.42)"
          fontSize="7.5"
          letterSpacing="2.4"
          fontFamily="var(--font-mono)"
        >
          GANTRY WIDTH
        </text>

        {/* rails */}
        <g stroke="rgba(245,245,247,0.18)" strokeWidth="1">
          <line x1="16" y1="392" x2="504" y2="392" />
          <line x1="16" y1="401" x2="504" y2="401" />
        </g>
        <g stroke="rgba(245,245,247,0.09)" strokeWidth="1">
          {Array.from({ length: 25 }).map((_, i) => (
            <line key={i} x1={20 + i * 20} y1="392" x2={20 + i * 20} y2="401" />
          ))}
        </g>

        {/* train */}
        <g>
          <path
            d="M36 344c0-5 4-9 9-9h264c26 2 58 10 86 22 10 4 16 8 16 11s-6 7-16 10c-28 11-60 16-86 17H45c-5 0-9-4-9-9Z"
            fill="url(#trainBody)"
          />
          <rect x="60" y="348" width="238" height="7" rx="3.5" fill="url(#glass)" />
          <g stroke="rgba(245,245,247,0.28)" strokeWidth="1">
            <line x1="120" y1="344" x2="120" y2="386" />
            <line x1="190" y1="344" x2="190" y2="386" />
            <line x1="260" y1="344" x2="260" y2="386" />
          </g>
          <rect x="36" y="376" width="392" height="2.5" fill="#D9342B" />
          <path d="M300 339c24 2 54 9 80 20" stroke="rgba(245,245,247,0.2)" strokeWidth="1" fill="none" />
          <text
            x="46"
            y="333"
            fill="rgba(245,245,247,0.4)"
            fontSize="7"
            letterSpacing="2"
            fontFamily="var(--font-mono)"
          >
            16-CAR CONSIST
          </text>
        </g>

        {/* gantry */}
        <g>
          <rect x="150" y="108" width="6" height="281" rx="1" fill="rgba(245,245,247,0.75)" />
          <rect x="330" y="108" width="6" height="281" rx="1" fill="rgba(245,245,247,0.75)" />
          <rect x="136" y="100" width="214" height="7" rx="2" fill="rgba(245,245,247,0.85)" />
          <g stroke="rgba(245,245,247,0.28)" strokeWidth="1">
            <path d="M156 120l22-14M336 120l-22-14" />
            <path d="M156 138l22-14M336 138l-22-14" />
          </g>

          {/* manifold + spray */}
          <line x1="164" y1="168" x2="322" y2="168" stroke="rgba(245,245,247,0.5)" strokeWidth="1.5" />
          {[178, 208, 238, 268, 298].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="168" x2={x} y2="176" stroke="#8DBBD4" strokeWidth="1.5" />
              <line
                x1={x}
                y1="176"
                x2={x}
                y2="340"
                stroke="#8DBBD4"
                strokeWidth="1"
                opacity="0.55"
                className="flow-line"
                style={{ animationDelay: `${i * 0.18}s` }}
              />
              <circle
                cx={x}
                cy="338"
                r="1.6"
                fill="#8DBBD4"
                className="drip"
                style={{ animationDelay: `${i * 0.34}s` }}
              />
            </g>
          ))}

          {/* brushes */}
          <g>
            <rect
              x="206"
              y="204"
              width="12"
              height="136"
              rx="6"
              fill="rgba(245,245,247,0.1)"
              stroke="rgba(245,245,247,0.35)"
            />
            <rect
              x="262"
              y="204"
              width="12"
              height="136"
              rx="6"
              fill="rgba(245,245,247,0.1)"
              stroke="rgba(245,245,247,0.35)"
            />
            {[216, 228, 240, 252, 264, 276, 288, 300, 312, 324].map((y) => (
              <g key={y} stroke="rgba(245,245,247,0.18)" strokeWidth="0.75">
                <line x1="206" y1={y} x2="218" y2={y} />
                <line x1="262" y1={y} x2="274" y2={y} />
              </g>
            ))}
          </g>

          {/* signal light */}
          <circle cx="343" cy="112" r="3" fill="#C6D63A" />
        </g>

        {/* floor label */}
        <g>
          <line x1="16" y1="420" x2="504" y2="420" stroke="rgba(245,245,247,0.14)" strokeWidth="0.75" strokeDasharray="2 6" />
          <text
            x="16"
            y="438"
            fill="rgba(245,245,247,0.34)"
            fontSize="7"
            letterSpacing="2.2"
            fontFamily="var(--font-mono)"
          >
            MOVABLE TYPE / DEPOT INSTALLATION
          </text>
          <text
            x="504"
            y="438"
            textAnchor="end"
            fill="rgba(245,245,247,0.34)"
            fontSize="7"
            letterSpacing="2.2"
            fontFamily="var(--font-mono)"
          >
            NS-JCW
          </text>
        </g>
      </svg>

      <div className="relative mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
        <p className="hidden text-[12.5px] text-white/55 sm:block">Gantry, brushes and water — one pass.</p>
        <a
          href="#products"
          className="group mono-label ml-auto flex items-center gap-2 text-paper transition-colors hover:text-lime"
        >
          Trains
          <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
        </a>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[104px]">
      <div
        className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: 'radial-gradient(circle, #1B3F9E 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-x relative grid gap-12 pb-14 pt-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-start lg:gap-16 lg:pb-20">
        <div>
          <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="mono-label flex items-center gap-2 text-ink">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-red" />
              Made in JCW
            </span>
            <span className="h-px w-8 bg-black/15" aria-hidden="true" />
            <span className="mono-label">Tokyo → Gurugram</span>
          </div>

          <h1 className="display max-w-[13ch]">
            Clean vehicles, <em className="font-serif italic tracking-[-0.03em]">engineered</em> in Japan.
          </h1>

          <p className="mt-7 max-w-[46ch] text-[16.5px] leading-[1.65] text-mute sm:text-[17.5px]">
            Washing systems for trains, buses, trucks, taxis and cars — from the maker of Japan&apos;s
            first car wash machine. Designed in Tokyo. Supported from Gurugram.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#products"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-[14px] font-medium text-paper transition-transform hover:-translate-y-0.5"
            >
              Explore products
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#india"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 text-[14px] font-medium text-ink transition-colors hover:border-ink/40 hover:bg-black/[0.03]"
            >
              Talk to our India team
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-black/10 pt-7 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-[26px] font-semibold tracking-[-0.03em]">{s.value}</span>
                  <span className="mt-1.5 block max-w-[105px] text-[11.5px] leading-[1.35] text-mute">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:pt-2">
          <HeroDiagram />
        </div>
      </div>
    </section>
  );
}
