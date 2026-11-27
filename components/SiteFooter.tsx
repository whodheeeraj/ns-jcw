import Link from 'next/link';
import { reels, site } from '@/lib/content';
import { BrandBadges } from '@/components/BrandBadges';

const productLinks = [
  { label: 'Trains', href: '/#products' },
  { label: 'Truck & bus', href: '/#products' },
  { label: 'Parts washing', href: '/#products' },
  { label: 'Taxi & car', href: '/#products' },
  { label: 'Water system', href: '/#products' },
];

const companyLinks = [
  { label: 'Story', href: '/#story' },
  { label: 'India', href: '/#india' },
  { label: 'Sustainability', href: '/#sustainability' },
  { label: 'Installations', href: '/#contact' },
  { label: 'Contact', href: '/#contact' },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="grid-fine-dark pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container-x relative py-14 sm:py-16">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="JCW home" className="inline-block">
              <BrandBadges />
            </Link>
            <p className="mt-5 max-w-[30ch] text-[12.5px] leading-relaxed text-white/45">
              {site.tagline}. Since 1947. Design, manufacturing and sales under one roof in Tokyo,
              with a team in Gurugram.
            </p>
            <p className="mono-label mt-6 text-white/25">Design concept for presentation</p>
          </div>

          <div>
            <p className="mono-label text-white/35">Products</p>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[12.5px] text-white/60 transition-colors hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label text-white/35">Reels</p>
            <ul className="mt-4 space-y-2.5">
              {reels.map((r) => (
                <li key={r.slug}>
                  <Link href="/reels" className="text-[12.5px] text-white/60 transition-colors hover:text-paper">
                    {r.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/reels" className="text-[12.5px] text-lime/80 transition-colors hover:text-lime">
                  Reel index →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mono-label text-white/35">Company</p>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[12.5px] text-white/60 transition-colors hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={site.site}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[12.5px] text-white/60 transition-colors hover:text-paper"
                >
                  ns-jcw.com ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/30">
            © {new Date().getFullYear()} Nihon Sharyou Senjouki Co., Ltd.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={`mailto:${site.email}`} className="text-[11.5px] text-white/45 hover:text-paper">
              {site.email}
            </a>
            <a href={site.phoneHref} className="text-[11.5px] text-white/45 hover:text-paper">
              {site.phone}
            </a>
            <a href="#main" className="mono-label text-white/35 hover:text-paper">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
