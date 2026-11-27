const FONT = 'var(--font-inter), Inter, Arial, sans-serif';

function Badge({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg
      viewBox="0 0 76 68"
      className="h-[34px] w-auto shrink-0"
      role="img"
      aria-label={label}
      shapeRendering="geometricPrecision"
    >
      {children}
    </svg>
  );
}

export function BrandBadges({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-[3px] ${className}`}>
      <Badge label="Made in JCW">
        <rect width="76" height="68" fill="#1B3F9E" />
        <path d="M0 0h76v9L0 19Z" fill="#C6D63A" />
        <g fill="#fff" fontFamily={FONT} fontWeight="800" fontSize="13" letterSpacing="0.2">
          <text x="6" y="32">MADE</text>
          <text x="6" y="47">IN</text>
          <text x="6" y="63">JCW.</text>
        </g>
      </Badge>

      <Badge label="Made in Tokyo">
        <rect width="76" height="68" fill="#fff" />
        <rect x="1.5" y="1.5" width="73" height="65" fill="none" stroke="#1B3F9E" strokeWidth="3" />
        <g fontFamily={FONT} fontWeight="800" fontSize="12.5" letterSpacing="0.2" fill="#1B3F9E">
          <text x="7" y="20">MADE</text>
          <text x="7" y="39">IN</text>
          <text x="7" y="59">
            <tspan fill="#D9342B">TOKYO</tspan>.
          </text>
        </g>
      </Badge>

      <Badge label="Make in India">
        <rect width="76" height="68" fill="#fff" />
        <rect x="1.5" y="1.5" width="73" height="65" fill="none" stroke="#1B3F9E" strokeWidth="3" />
        <g fontFamily={FONT} fontWeight="800" fontSize="12.5" letterSpacing="0.2" fill="#1B3F9E">
          <text x="7" y="20">MAKE</text>
          <text x="7" y="39">IN</text>
          <text x="7" y="59">
            <tspan fill="#E8892B">IND</tspan>
            <tspan fill="#2E8B57">IA</tspan>.
          </text>
        </g>
      </Badge>
    </span>
  );
}
