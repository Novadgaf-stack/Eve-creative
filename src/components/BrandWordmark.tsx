interface BrandWordmarkProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandWordmark({ tone = 'dark', size = 'md' }: BrandWordmarkProps) {
  const colorClass = tone === 'light' ? 'text-warm-ivory' : 'text-espresso';
  const accentClass = tone === 'light' ? 'text-antique-gold' : 'text-warm-taupe';

  if (size === 'sm') {
    return (
      <span
        className={`inline-flex items-baseline gap-1.5 font-sans whitespace-nowrap shrink-0 tracking-[0.22em] ${colorClass}`}
      >
        <span className="text-[15px] font-semibold">EVE</span>
        <span className={`text-[11px] font-normal tracking-[0.2em] ${accentClass}`}>
          CREATIVE STUDIO
        </span>
      </span>
    );
  }

  if (size === 'lg') {
    return (
      <span className={`inline-flex flex-col font-sans leading-none ${colorClass}`}>
        <span className="text-[clamp(2rem,3.5vw,2.75rem)] font-light tracking-[0.34em]">EVE</span>
        <span className={`mt-2 text-[11px] font-medium tracking-[0.32em] ${accentClass}`}>
          CREATIVE STUDIO
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-baseline gap-2 font-sans whitespace-nowrap shrink-0 tracking-[0.24em] ${colorClass}`}
    >
      <span className="text-[17px] font-semibold">EVE</span>
      <span className={`text-[11px] font-normal tracking-[0.2em] ${accentClass}`}>
        CREATIVE STUDIO
      </span>
    </span>
  );
}
