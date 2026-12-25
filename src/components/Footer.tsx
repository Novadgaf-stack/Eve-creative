import { ArrowUpRight } from 'lucide-react';
import { STUDIO_BRAND } from '../data/content';
import type { PageId } from '../types/studio';
import { buildGeneralMailtoUrl, buildGeneralWhatsAppUrl } from '../utils/studioLogic';
import { BrandWordmark } from './BrandWordmark';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 rounded-t-[28px] bg-dark-roast text-warm-ivory md:rounded-t-[36px]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-22">
        <div className="grid gap-12 border-b border-warm-ivory/12 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block rounded-[10px] py-1 transition-opacity hover:opacity-85"
              aria-label="EVE Creative Studio home"
            >
              <BrandWordmark tone="light" size="md" />
            </a>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.75] text-warm-ivory/75">
              {STUDIO_BRAND.tagline} A creative studio built around storytelling, brand
              communication, and thoughtful creative expression.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[12px] font-semibold tracking-[0.16em] text-antique-gold">
              Studio
            </h2>
            <ul className="mt-5 space-y-2.5 text-[14px]">
              {(
                [
                  { label: 'Home', page: 'home' },
                  { label: 'About', page: 'about' },
                  { label: 'Services', page: 'services' },
                  { label: 'Portfolio', page: 'portfolio' },
                  { label: 'The Writing', page: 'writing' },
                  { label: 'Contact', page: 'contact' },
                  { label: 'Studio Desk', page: 'studio-desk' },
                ] as Array<{ label: string; page: PageId }>
              ).map((link) => (
                <li key={link.page}>
                  <a
                    href={link.page === 'home' ? '/' : `/${link.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.page);
                    }}
                    className="inline-flex py-0.5 text-warm-ivory/78 transition-colors duration-200 hover:text-warm-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[12px] font-semibold tracking-[0.16em] text-antique-gold">
              Direct Contact
            </h2>
            <div className="mt-5 space-y-3 text-[14px]">
              <a
                href={buildGeneralMailtoUrl(STUDIO_BRAND.email)}
                className="group flex items-center justify-between rounded-[14px] border border-warm-ivory/14 bg-warm-ivory/5 px-4 py-3.5 text-warm-ivory/90 transition-all duration-200 hover:border-antique-gold/60 hover:bg-warm-ivory/10 hover:text-warm-ivory"
              >
                <span className="truncate">{STUDIO_BRAND.email}</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-antique-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
              <a
                href={buildGeneralWhatsAppUrl(STUDIO_BRAND.whatsappInternational)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[14px] border border-warm-ivory/14 bg-warm-ivory/5 px-4 py-3.5 text-warm-ivory/90 transition-all duration-200 hover:border-antique-gold/60 hover:bg-warm-ivory/10 hover:text-warm-ivory"
              >
                <span className="tabular-nums">WhatsApp · {STUDIO_BRAND.whatsappDisplay}</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-antique-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="mt-2 inline-flex cursor-pointer items-center gap-2 px-1 py-1 text-[13px] font-medium tracking-[0.06em] text-dusty-rose transition-colors duration-200 hover:text-warm-ivory"
              >
                Open project inquiry form
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-[12px] tracking-[0.04em] text-warm-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">© {year} EVE Creative Studio. All rights reserved.</p>
          <p>Storytelling · Copywriting · Branding · Creative Production</p>
        </div>
      </div>
    </footer>
  );
}
