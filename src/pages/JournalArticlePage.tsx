import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ENTRIES } from '../data/content';
import type { PageId } from '../types/studio';
import { EditorialImage } from '../components/EditorialImage';
import { ChapterReader } from '../components/ChapterReader';

interface JournalArticlePageProps {
  slug?: string;
  onNavigate: (page: PageId, slug?: string) => void;
}

export function JournalArticlePage({ slug, onNavigate }: JournalArticlePageProps) {
  const index = JOURNAL_ENTRIES.findIndex((item) => item.slug === slug);
  const entry = index >= 0 ? JOURNAL_ENTRIES[index] : JOURNAL_ENTRIES[0];
  const nextEntry = JOURNAL_ENTRIES[(index >= 0 ? index + 1 : 1) % JOURNAL_ENTRIES.length];

  return (
    <article>
      <div className="border-b border-espresso/12">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5 md:px-10">
          <button
            type="button"
            onClick={() => onNavigate('writing')}
            className="editorial-link cursor-pointer text-[13px] font-medium tracking-[0.04em] text-warm-taupe hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Back to The Writing
          </button>
          <span className="text-[12px] text-warm-taupe">
            {entry.category} <span aria-hidden="true">·</span> {entry.readTime}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-24">
        <header className="border-b border-espresso/12 pb-10">
          <p className="text-[12px] tracking-[0.12em] text-warm-taupe">
            {entry.issue} <span aria-hidden="true">·</span> {entry.dateLabel}
          </p>
          <h1 className="mt-4 text-[clamp(2rem,3.6vw,2.85rem)] font-light leading-[1.2] tracking-[-0.02em] text-espresso">
            {entry.title}
          </h1>
          {entry.subtitleLabel && (
            <p className="mt-3 text-[13px] font-medium text-warm-taupe">{entry.subtitleLabel}</p>
          )}
          <p className="mt-5 text-[16px] leading-[1.75] text-warm-taupe">{entry.summary}</p>
        </header>

        {entry.image && (
          <figure className="my-12">
            <EditorialImage
              src={entry.image}
              alt={entry.imageAlt || entry.title}
              label={entry.title}
              aspectClass="aspect-[4/3]"
              radiusClass="rounded-[24px]"
              priority
            />
          </figure>
        )}

        {entry.chapters && entry.chapters.length > 0 && (
          <div className="my-10">
            <ChapterReader chapters={entry.chapters} isOngoing={entry.isOngoingStory} />
          </div>
        )}

        {entry.body.length > 0 && (
          <div
            className={`my-12 max-w-[65ch] space-y-7 text-espresso/92 ${
              entry.preserveLineBreaks
                ? 'whitespace-pre-line rounded-[20px] border border-espresso/12 bg-pure-white/70 p-8 text-[19px] font-light italic leading-[2]'
                : 'text-[17px] font-normal leading-[1.9]'
            }`}
          >
            {entry.body.map((block, i) => (
              <p key={i}>{block}</p>
            ))}
          </div>
        )}

        <div className="mt-16 border-t border-espresso/15 pt-10">
          <p className="text-[12px] tracking-[0.12em] text-warm-taupe">Continue reading</p>
          <button
            type="button"
            onClick={() => onNavigate('writing-detail', nextEntry.slug)}
            className="mt-2 inline-flex cursor-pointer items-center gap-3 text-left text-[22px] font-light text-espresso transition-colors hover:text-warm-taupe"
          >
            <span>{nextEntry.title}</span>
            <ArrowRight className="h-5 w-5 shrink-0" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </article>
  );
}
