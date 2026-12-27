interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function Logo({ variant = 'light', size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const textClass =
    variant === 'light'
      ? 'text-white'
      : 'text-ink-primary';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        className={`${iconSize} shrink-0`}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#101A2E" />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          stroke="url(#hfLogoBorder)"
          strokeWidth="2.5"
          strokeOpacity="0.7"
        />
        <path
          d="M18 46V18H25.5V29.5H38.5V18H46V46H38.5V36H25.5V46H18Z"
          fill="url(#hfLogoGlyph)"
        />
        <circle cx="48" cy="18" r="4.2" fill="#39C9BB" />
        <defs>
          <linearGradient id="hfLogoGlyph" x1="18" y1="18" x2="46" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#6294FF" />
          </linearGradient>
          <linearGradient id="hfLogoBorder" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#477CF5" />
            <stop offset="1" stopColor="#39C9BB" />
          </linearGradient>
        </defs>
      </svg>
      <span className={`font-display text-lg font-bold tracking-tight ${textClass}`}>
        Hostel<span className="text-electric">Flow</span>
      </span>
    </span>
  );
}
