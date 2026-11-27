import type { Metadata } from 'next';
import Link from 'next/link';
import { ReelGallery } from '@/components/ReelGallery';
import { ArrowIcon } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Reels',
  description:
    'Three vertical 9:16 pieces made for JCW — a 40-second 3D promo, a bullet-train story and a process animation.',
};

export default function ReelsPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-[112px]">
        <div className="container-x pt-10">
          <Link
            href="/"
            className="mono-label inline-flex items-center gap-2 text-mute transition-colors hover:text-ink"
          >
            <ArrowIcon className="h-3 w-3 rotate-180" />
            JCW home
          </Link>

          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div>
              <p className="mono-label mb-4">Reel index — 03 pieces</p>
              <h1 className="display max-w-[14ch]">Vertical work, made to be watched.</h1>
            </div>
            <p className="max-w-[42ch] text-[15px] leading-relaxed text-mute md:ml-auto md:text-right">
              Each reel is a standalone WebGL page at 9:16. Play them in the phone frame, or open
              one full-bleed in a new tab.
            </p>
          </div>
        </div>
      </section>

      <section className="relative mt-14 overflow-hidden bg-ink py-14 text-paper sm:py-20">
        <div className="grid-fine-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="container-x relative">
          <ReelGallery headingLevel="h2" />
        </div>
      </section>

      <section className="container-x py-16">
        <div className="grid gap-8 border-t border-black/10 pt-8 md:grid-cols-3">
          <div>
            <p className="mono-label mb-3">Format</p>
            <p className="text-[13.5px] leading-relaxed text-mute">
              1080 × 1920, self-contained HTML. No video files to re-encode when a price, model
              name or crowd changes.
            </p>
          </div>
          <div>
            <p className="mono-label mb-3">Publishing</p>
            <p className="text-[13.5px] leading-relaxed text-mute">
              Play, mute and replay controls hide during playback so a clean capture can be
              screen-recorded in one take.
            </p>
          </div>
          <div>
            <p className="mono-label mb-3">Performance</p>
            <p className="text-[13.5px] leading-relaxed text-mute">
              The landing page only mounts a reel when you open it. Nothing heavy loads until you
              press play.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
