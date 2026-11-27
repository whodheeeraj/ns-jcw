import { marquee } from '@/lib/content';

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee overflow-hidden border-y border-black/10 bg-paper py-3.5">
      <div className="marquee-track items-center gap-8 pr-8">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-8">
            <span className="mono-label whitespace-nowrap text-ink/55">{item}</span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-red/60" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
