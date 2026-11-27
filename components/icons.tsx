type IconProps = { className?: string };

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function TrainIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M6 16V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v9" />
      <path d="M6 16h12v2H6z" />
      <path d="M9 4v9M15 4v9" opacity=".5" />
      <path d="M4 21l2-3M20 21l-2-3" />
      <circle cx="12" cy="11.5" r=".8" fill="currentColor" stroke="none" />
      <path d="M3 13h2M19 13h2" />
    </svg>
  );
}

export function BusIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <rect x="4" y="4" width="16" height="13" rx="2.5" />
      <path d="M4 10h16" opacity=".5" />
      <path d="M7.5 17v2M16.5 17v2" />
      <circle cx="7.5" cy="19" r="1.4" />
      <circle cx="16.5" cy="19" r="1.4" />
      <path d="M4 8h16" opacity=".25" />
    </svg>
  );
}

export function PartsIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </svg>
  );
}

export function CarIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M4 14l1.4-4.2A2.5 2.5 0 0 1 7.8 8h8.4a2.5 2.5 0 0 1 2.4 1.8L20 14" />
      <path d="M3 14h18v4H3z" />
      <circle cx="7" cy="18" r="1.5" />
      <circle cx="17" cy="18" r="1.5" />
      <path d="M5.5 14l1-2h11l1 2" opacity=".5" />
    </svg>
  );
}

export function WaterIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M12 3.5c3.2 3.6 5.5 6.4 5.5 9.1a5.5 5.5 0 1 1-11 0c0-2.7 2.3-5.5 5.5-9.1Z" />
      <path d="M9.5 13.4a2.6 2.6 0 0 0 2.6 2.6" opacity=".6" />
    </svg>
  );
}

export function CatalogIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      <path d="M5 4h11l3 3v13H5z" />
      <path d="M16 4v3h3" />
      <path d="M8 11h8M8 14.5h8M8 18h5" opacity=".6" />
    </svg>
  );
}

export function ArrowIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function PlayIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="currentColor">
      <path d="M7.4 5.2a.8.8 0 0 1 1.2-.7l7 4.8a.8.8 0 0 1 0 1.4l-7 4.8a.8.8 0 0 1-1.2-.7V5.2Z" />
    </svg>
  );
}

export function CloseIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" {...base} strokeWidth={1.6}>
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  );
}

export function ExternalIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" {...base}>
      <path d="M6 3H3v10h10v-3" />
      <path d="M9 3h4v4M13 3L7.5 8.5" />
    </svg>
  );
}

export const productIcons = {
  train: TrainIcon,
  bus: BusIcon,
  parts: PartsIcon,
  car: CarIcon,
  water: WaterIcon,
  catalog: CatalogIcon,
};
