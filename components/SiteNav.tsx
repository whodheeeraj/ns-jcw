'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { nav, site } from '@/lib/content';
import { BrandBadges } from '@/components/BrandBadges';

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-black/10 bg-paper/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="JCW home — Made in JCW, Made in Tokyo, Make in India"
        >
          <BrandBadges />
          <span className="hidden text-[8.5px] leading-[1.25] tracking-[0.14em] text-mute uppercase xl:block">
            Nihon Sharyou
            <br />
            Senjouki
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              className="rounded-full px-3 py-2 text-[13.5px] text-ink/70 transition-colors hover:bg-black/5 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${site.email}`}
            className="hidden rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-paper transition-transform hover:-translate-y-0.5 sm:block"
          >
            Get a quote
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-paper/60 lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-all duration-300 ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-[1.5px] w-4 bg-ink transition-opacity duration-200 ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-all duration-300 ${
                  open ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-y-auto border-t border-black/5 bg-paper transition-[height,opacity] duration-500 lg:hidden ${
          open ? 'h-[calc(100dvh-72px)] opacity-100' : 'h-0 opacity-0'
        }`}
      >
        <nav className="container-x flex flex-col py-4" aria-label="Mobile">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-black/5 py-4 text-2xl font-medium tracking-tight"
            >
              {item.label}
              <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
            </Link>
          ))}
          <a
            href={`mailto:${site.email}`}
            onClick={() => setOpen(false)}
            className="mt-5 rounded-full bg-ink px-5 py-4 text-center text-sm font-medium text-paper"
          >
            Get a quote
          </a>
          <p className="py-4 text-center text-xs text-mute">{site.phone}</p>
        </nav>
      </div>
    </header>
  );
}
