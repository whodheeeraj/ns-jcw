'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { reels, type Reel } from '@/lib/content';
import { ArrowIcon, CloseIcon, ExternalIcon, PlayIcon } from '@/components/icons';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

function Poster({ reel, index }: { reel: Reel; index: number }) {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 85% at 50% 12%, ${reel.accent}2e 0%, #0c0c0e 58%, #08080a 100%)`,
        }}
      />
      <div className="grid-fine-dark absolute inset-0 opacity-50" />
      <div
        className="absolute inset-x-0 top-0 h-40 opacity-30 blur-2xl"
        style={{ background: `linear-gradient(180deg, ${reel.accent}, transparent)` }}
      />
      <span
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-semibold leading-none text-white/[0.055]"
        style={{ fontSize: '11rem', letterSpacing: '-0.06em' }}
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <svg
        viewBox="0 0 300 540"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <g stroke="rgba(255,255,255,0.10)" strokeWidth="0.8" fill="none">
          <path d="M-20 430C60 400 120 450 200 418s90-6 130-30" />
          <path d="M-20 448C60 418 120 468 200 436s90-6 130-30" opacity=".6" />
          <path d="M-20 466C60 436 120 486 200 454s90-6 130-30" opacity=".3" />
        </g>
      </svg>
    </div>
  );
}

export function ReelGallery({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (active === null) return;
    lastTrigger.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      const root = dialogRef.current;
      if (!root) return;
      const focusables = root.querySelectorAll<HTMLElement>('button, a[href], iframe, [tabindex]:not([tabindex="-1"])');
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      lastTrigger.current?.focus?.();
    };
  }, [active, close]);

  const reel = active === null ? null : reels[active];
  const Heading = headingLevel;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {reels.map((r, i) => (
          <button
            key={r.slug}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Play reel: ${r.title}`}
            className="group relative block w-full overflow-hidden rounded-[20px] border border-white/10 bg-ink-2 text-left transition-all duration-500 hover:-translate-y-1 hover:border-white/25"
          >
            <div className="relative aspect-[9/16] w-full overflow-hidden">
              {r.poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`${BASE}${r.poster}`}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <Poster reel={r} index={i} />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

              <div className="absolute inset-0 grid place-items-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-ink">
                  <PlayIcon className="ml-0.5 h-5 w-5" />
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="mono-label mb-2 text-white/55">{r.kicker}</p>
                <Heading className="text-[21px] font-medium leading-[1.15] tracking-[-0.02em] text-white">
                  {r.title}
                </Heading>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                  {r.meta}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {r.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] text-white/55"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {reel && (
        <div
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${reel.title} — reel player`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div ref={dialogRef} className="flex w-full flex-col items-center">
            <div className="mb-3 flex w-full max-w-[440px] items-start justify-between gap-4">
              <div>
                <p className="mono-label text-white/45">{reel.kicker}</p>
                <p className="mt-1 text-[15px] font-medium text-white">{reel.title}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white hover:text-ink"
                aria-label="Close reel player"
              >
                <CloseIcon />
              </button>
            </div>

            <div
              className="relative overflow-hidden rounded-[22px] border border-white/15 bg-black shadow-2xl shadow-black/60"
              style={{ height: 'min(76vh, 160vw, 760px)', aspectRatio: '9 / 16', width: 'auto' }}
            >
              <iframe
                src={`${BASE}/reels/${reel.slug}/`}
                title={reel.title}
                className="h-full w-full border-0"
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="mt-3 flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/35">
                {reel.meta}
              </p>
              <a
                href={`${BASE}/reels/${reel.slug}/`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-[11.5px] text-white/60 transition-colors hover:text-white"
              >
                Open standalone <ExternalIcon className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function ReelIndexLink() {
  return (
    <Link href="/reels" className="mono-label group flex items-center gap-2 text-white/70 hover:text-lime">
      All three reels
      <ArrowIcon className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
