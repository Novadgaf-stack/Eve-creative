import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { JOURNAL_ENTRIES } from '../data/content';
import type { PageId } from '../types/studio';
import { ChapterReader } from '../components/ChapterReader';

interface WritingDetailPageProps {
  slug?: string;
  onNavigate: (page: PageId, slug?: string) => void;
}

export function WritingDetailPage({ slug, onNavigate }: WritingDetailPageProps) {
  const index = JOURNAL_ENTRIES.findIndex((item) => item.slug === slug);
  const entry = index >= 0 ? JOURNAL_ENTRIES[index] : JOURNAL_ENTRIES[0];
  const prevEntry =
    JOURNAL_ENTRIES[(index - 1 + JOURNAL_ENTRIES.length) % JOURNAL_ENTRIES.length];
  const nextEntry =
    JOURNAL_ENTRIES[(index + 1) % JOURNAL_ENTRIES.length];

  const isArticle = entry.category === 'Article';
  const isPoem = entry.category === 'Poetry';
  const isProse = entry.category === 'Romantic Prose';
  const isFiction = entry.category === 'Serialized Fiction';

  return (
    <div data-testid={`writing-layout-${entry.category.toLowerCase().replace(/\s+/g, '-')}`}>
      {/* Quiet Top Reading Bar */}
      <div className="border-b border-espresso/12 bg-pure-white/45">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-10">
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('writing')}
              className="editorial-link cursor-pointer text-[13px] font-medium text-warm-taupe hover:text-espresso"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              Back to The Writing
            </button>
            <span className="hidden h-3.5 w-px bg-espresso/20 sm:inline-block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="hidden cursor-pointer text-[12px] text-warm-taupe transition-colors hover:text-espresso sm:inline-block"
            >
              Selected Concepts
            </button>
          </div>
          <span className="border-b border-dusty-rose/80 pb-0.5 text-[12px] font-medium text-espresso/85">
            Original Work · {entry.category}
          </span>
        </div>
      </div>

      {/* 1. EDITORIAL ARTICLE LAYOUT */}
      {isArticle && (
        <article className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-24">
          <header className="border-b-2 border-espresso/18 pb-10">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-warm-taupe">
              {entry.subtitleLabel}
            </p>
            <h1 className="mt-5 text-[clamp(2rem,4vw,3.05rem)] font-light leading-[1.18] tracking-[-0.02em] text-espresso">
              {entry.title}
            </h1>
            <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.72] text-warm-taupe">
              {entry.summary}
            </p>
          </header>

          {entry.body.length > 0 && (
            <div className="mt-12 max-w-[65ch] space-y-7 text-[17px] font-normal leading-[1.92] text-espresso/92">
              {entry.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          )}
        </article>
      )}

      {/* 2. INTIMATE POETRY PRESENTATION */}
      {isPoem && (
        <article className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-24">
          <div className="rounded-[28px] border border-espresso/12 bg-pure-white px-8 py-14 text-center md:px-16 md:py-20">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-warm-taupe">
              {entry.subtitleLabel}
            </p>
            <h1 className="mt-5 text-[clamp(2rem,3.8vw,2.9rem)] font-light leading-[1.2] tracking-[-0.015em] text-espresso">
              {entry.title}
            </h1>
            <div className="mx-auto my-9 h-px w-16 bg-antique-gold/80" aria-hidden="true" />

            {entry.body.length > 0 && (
              <div className="mx-auto max-w-[44ch] whitespace-pre-line text-left text-[clamp(1.12rem,2vw,1.3rem)] font-light leading-[2.15] text-espresso">
                {entry.body.map((stanza, i) => (
                  <p key={i} className={i > 0 ? 'mt-8' : ''}>
                    {stanza}
                  </p>
                ))}
              </div>
            )}
          </div>
        </article>
      )}

      {/* 3. LYRICAL / ROMANTIC PROSE FOLIO */}
      {isProse && (
        <article className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-24">
          <div className="rounded-[28px] border border-espresso/12 bg-pure-white/75 px-8 py-14 md:px-16 md:py-20">
            <header className="text-center">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-warm-taupe">
                {entry.subtitleLabel}
              </p>
              <h1 className="mt-5 text-[clamp(2rem,3.8vw,2.9rem)] font-light italic leading-[1.2] text-espresso">
                {entry.title}
              </h1>
              <div className="mx-auto mt-8 h-px w-20 bg-dusty-rose/80" aria-hidden="true" />
            </header>

            {entry.body.length > 0 && (
              <div className="mx-auto mt-10 max-w-[58ch] space-y-7 text-[18px] font-light leading-[1.98] text-espresso/95">
                {entry.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            )}
          </div>
        </article>
      )}

      {/* 4. DEDICATED ONLINE BOOK-READING EXPERIENCE */}
      {isFiction && (
        <article className="mx-auto max-w-5xl px-6 py-16 md:px-10 md:py-22">
          <header className="rounded-[28px] bg-dark-roast px-8 py-14 text-warm-ivory md:px-14 md:py-16">
            <div className="flex flex-wrap items-center gap-3 text-[12px] text-antique-gold">
              <BookOpen className="h-4 w-4" strokeWidth={1.5} />
              <span>Original Fiction</span>
              <span aria-hidden="true">·</span>
              <span>Ongoing Story</span>
            </div>
            <h1 className="mt-5 text-[clamp(2rem,4vw,3.1rem)] font-light leading-[1.16] tracking-[-0.02em] text-warm-ivory">
              {entry.title}
            </h1>
            <p className="mt-3 text-[13px] tracking-[0.04em] text-warm-ivory/75">
              {entry.subtitleLabel}
            </p>
            {entry.body.length > 0 ? (
              <div className="mt-6 max-w-[60ch] space-y-4 text-[15px] leading-[1.8] text-warm-ivory/82">
                {entry.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="mt-6 max-w-[60ch] text-[15px] leading-[1.8] text-warm-ivory/80">
                {entry.summary}
              </p>
            )}
          </header>

          {entry.chapters && entry.chapters.length > 0 && (
            <div className="mt-10">
              <ChapterReader chapters={entry.chapters} isOngoing={entry.isOngoingStory} />
            </div>
          )}
        </article>
      )}

      {/* Piece-to-Piece Navigation + Separate Collections CTA */}
      <nav
        className="border-t border-espresso/12 bg-pure-white/45"
        aria-label="Navigate between original writing works"
      >
        <div className="mx-auto max-w-5xl px-6 py-12 md:px-10">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
                Previous Piece
              </p>
              <button
                type="button"
                onClick={() => onNavigate('writing-detail', prevEntry.slug)}
                className="mt-2 inline-flex cursor-pointer items-center gap-2.5 text-left text-[18px] font-light text-espresso transition-colors hover:text-warm-taupe"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{prevEntry.title}</span>
              </button>
            </div>
            <div className="sm:text-right">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
                Next Piece
              </p>
              <button
                type="button"
                onClick={() => onNavigate('writing-detail', nextEntry.slug)}
                className="mt-2 inline-flex cursor-pointer items-center gap-2.5 text-left text-[18px] font-light text-espresso transition-colors hover:text-warm-taupe sm:flex-row-reverse sm:text-right"
              >
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{nextEntry.title}</span>
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-espresso/12 pt-8">
            <button
              type="button"
              onClick={() => onNavigate('writing')}
              className="editorial-link cursor-pointer text-[13px] font-semibold text-espresso"
            >
              View all works in The Writing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="cursor-pointer text-[13px] text-warm-taupe transition-colors hover:text-espresso"
            >
              Explore Selected Concepts separately →
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
