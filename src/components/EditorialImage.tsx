import { useState } from 'react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  label?: string;
  aspectClass?: string;
  radiusClass?: string;
  className?: string;
  hoverZoom?: boolean;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  label = 'EVE Creative Studio',
  aspectClass = 'aspect-[4/3]',
  radiusClass = 'rounded-[24px]',
  className = '',
  hoverZoom = false,
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex w-full items-end overflow-hidden bg-espresso p-7 text-warm-ivory ring-1 ring-inset ring-espresso/10 ${radiusClass} ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,143,131,0.16),transparent_58%)]"
          aria-hidden="true"
        />
        <div className="relative flex w-full flex-col gap-1 border-t border-warm-ivory/20 pt-3.5">
          <span className="text-[11px] tracking-[0.2em] text-antique-gold">
            ARCHIVE FRAME
          </span>
          <span className="text-[15px] font-normal text-warm-ivory/90">{label}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-espresso/6 ring-1 ring-inset ring-espresso/8 ${radiusClass} ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hoverZoom ? 'group-hover:scale-[1.03]' : ''
        }`}
      />
    </div>
  );
}
