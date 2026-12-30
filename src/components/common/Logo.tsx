import hostelFlowEmblem from '../../assets/hostelflow-emblem.png';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function Logo({ variant = 'light', size = 'md' }: LogoProps) {
  const pxSize = size === 'sm' ? 32 : 36;
  const textClass =
    variant === 'light'
      ? 'text-white'
      : 'text-ink-primary';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src={hostelFlowEmblem}
        alt="HostelFlow"
        width={pxSize}
        height={pxSize}
        className="shrink-0 rounded-lg object-contain"
        style={{ width: pxSize, height: pxSize }}
      />
      <span className={`font-display text-lg font-bold tracking-tight ${textClass}`}>
        Hostel<span className="text-electric">Flow</span>
      </span>
    </span>
  );
}
