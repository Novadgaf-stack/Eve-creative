import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../types/studio';
import { BrandWordmark } from './BrandWordmark';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ label: string; page: PageId }> = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Portfolio', page: 'portfolio' },
  { label: 'The Writing', page: 'writing' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  const isActive = (page: PageId) => {
    if (currentPage === page) return true;
    if (page === 'portfolio' && currentPage === 'project-detail') return true;
    if (
      page === 'writing' &&
      (currentPage === 'writing-detail' ||
        currentPage === 'journal' ||
        currentPage === 'journal-article')
    ) {
      return true;
    }
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'border-espresso/12 bg-warm-ivory/95 backdrop-blur-md'
          : 'border-espresso/8 bg-warm-ivory/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-8 px-6 md:h-[82px] md:px-10">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-[10px] py-2 transition-opacity duration-200 hover:opacity-80"
          aria-label="EVE Creative Studio home"
        >
          <BrandWordmark tone="dark" size="sm" />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.page);
            return (
              <a
                key={item.page}
                href={item.page === 'home' ? '/' : `/${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.page);
                }}
                aria-current={active ? 'page' : undefined}
                className={`group relative shrink-0 whitespace-nowrap py-1.5 text-[13px] tracking-[0.05em] transition-colors duration-200 ${
                  active
                    ? 'font-semibold text-espresso'
                    : 'font-normal text-warm-taupe hover:text-espresso'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-espresso transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single softly rounded primary CTA action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hidden shrink-0 cursor-pointer items-center justify-center rounded-[14px] bg-espresso px-6 py-2.5 text-[12.5px] font-medium tracking-[0.08em] text-warm-ivory whitespace-nowrap transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-dark-roast md:inline-flex"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[12px] border border-espresso/18 bg-pure-white/40 text-espresso transition-colors duration-200 hover:bg-pure-white/80 md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-espresso/10 bg-warm-ivory px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-1 rounded-[20px] border border-espresso/10 bg-pure-white/65 p-4">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.page);
              return (
                <a
                  key={item.page}
                  href={item.page === 'home' ? '/' : `/${item.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.page);
                    setMenuOpen(false);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[46px] items-center justify-between rounded-[12px] px-4 text-[15px] tracking-[0.03em] transition-colors ${
                    active
                      ? 'bg-espresso/8 font-semibold text-espresso'
                      : 'text-warm-taupe hover:bg-espresso/5 hover:text-espresso'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-[1.5px] w-5 rounded-full bg-antique-gold" aria-hidden="true" />}
                </a>
              );
            })}
            <a
              href="/studio-desk"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('studio-desk');
                setMenuOpen(false);
              }}
              aria-current={currentPage === 'studio-desk' ? 'page' : undefined}
              className={`flex min-h-[46px] items-center justify-between rounded-[12px] px-4 text-[15px] tracking-[0.03em] transition-colors ${
                currentPage === 'studio-desk'
                  ? 'bg-espresso/8 font-semibold text-espresso'
                  : 'text-warm-taupe hover:bg-espresso/5 hover:text-espresso'
              }`}
            >
              <span>Studio Desk</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                setMenuOpen(false);
              }}
              className="mt-3 flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[14px] bg-espresso text-[13px] font-medium tracking-[0.08em] text-warm-ivory transition-colors hover:bg-dark-roast"
            >
              Contact
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
