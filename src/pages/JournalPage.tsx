import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_CATEGORIES, JOURNAL_ENTRIES } from '../data/content';
import type { JournalCategory, PageId } from '../types/studio';
import { filterJournalEntries } from '../utils/studioLogic';
import { EditorialImage } from '../components/EditorialImage';

interface JournalPageProps {
  onNavigate: (page: PageId, slug?: string) => void;
}

export function JournalPage({ onNavigate }: JournalPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<JournalCategory>('All');
  const filtered = filterJournalEntries(JOURNAL_ENTRIES, selectedCategory);
  const leadEntry = selectedCategory === 'All' ? filtered[0] : undefined;
  const archiveEntries = leadEntry ? filtered.slice(1) : filtered;

  return (
    <div>
      {/* Masthead */}
      <section className="border-b border-espresso/12">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <p className="text-[12px] font-medium tracking-[0.14em] text-warm-taupe">
            The Journal · Original Writing
          </p>
          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.18] tracking-[-0.02em] text-espresso lg:col-span-7">
              Reflective essays, poetry, lyrical prose, and serialized fiction.
            </h1>
            <p className="text-[15px] leading-[1.8] text-warm-taupe lg:col-span-5">
              Dedicated reading room for EVE Creative Studio’s four original writing samples,
              kept distinct from self-initiated brand concept work.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-espresso/12 bg-pure-white/55">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter journal entries">
            {JOURNAL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[38px] cursor-pointer rounded-[10px] border px-3.5 py-1.5 text-[12px] font-medium tracking-[0.03em] whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? 'border-espresso bg-espresso text-warm-ivory'
                      : 'border-espresso/16 bg-pure-white/50 text-warm-taupe hover:border-espresso/45 hover:bg-pure-white hover:text-espresso'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-[12px] text-warm-taupe tabular-nums">
            {filtered.length} {filtered.length === 1 ? 'original work' : 'original works'}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        {/* Featured Lead Entry */}
        {leadEntry && (
          <article className="group mb-16 grid items-center gap-10 border-b border-espresso/15 pb-16 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <a
                href={`/journal/${leadEntry.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('journal-article', leadEntry.slug);
                }}
                className="block"
              >
                <EditorialImage
                  src={leadEntry.image}
                  alt={leadEntry.imageAlt || leadEntry.title}
                  label={leadEntry.title}
                  aspectClass="aspect-[4/3]"
                  radiusClass="rounded-[24px]"
                  hoverZoom
                  priority
                />
              </a>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[12px] text-warm-taupe">
                {leadEntry.issue} <span aria-hidden="true">·</span> {leadEntry.category}{' '}
                <span aria-hidden="true">·</span> {leadEntry.readTime}
              </p>
              <h2 className="mt-4 text-[clamp(1.75rem,2.8vw,2.35rem)] font-light leading-[1.24] text-espresso">
                <a
                  href={`/journal/${leadEntry.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('journal-article', leadEntry.slug);
                  }}
                  className="transition-colors hover:text-warm-taupe"
                >
                  {leadEntry.title}
                </a>
              </h2>
              <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.82] text-warm-taupe">
                {leadEntry.summary}
              </p>
              <p className="mt-3 inline-block border-b border-dusty-rose/80 text-[12px] font-medium text-espresso/85">
                {leadEntry.dateLabel}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('journal-article', leadEntry.slug)}
                className="editorial-link mt-7 cursor-pointer text-[13px] font-semibold tracking-[0.06em] text-espresso"
              >
                Open reading room
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </article>
        )}

        {/* Archive List */}
        <div className="divide-y divide-espresso/12">
          {archiveEntries.map((entry) => (
            <article
              key={entry.slug}
              className="grid gap-6 rounded-[16px] px-4 py-9 transition-colors duration-200 hover:bg-pure-white/45 lg:grid-cols-12 lg:items-baseline"
            >
              <div className="lg:col-span-3">
                <p className="text-[12px] text-warm-taupe">
                  {entry.category} <span aria-hidden="true">·</span> {entry.readTime}
                </p>
                <p className="mt-1 inline-block border-b border-dusty-rose/80 text-[12px] font-medium text-espresso/85">
                  {entry.dateLabel}
                </p>
              </div>
              <div className="lg:col-span-7">
                <h2 className="text-[22px] font-light leading-[1.3] text-espresso">
                  <a
                    href={`/journal/${entry.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('journal-article', entry.slug);
                    }}
                    className="transition-colors hover:text-warm-taupe"
                  >
                    {entry.title}
                  </a>
                </h2>
                <p className="mt-2.5 max-w-[58ch] text-[14px] leading-[1.75] text-warm-taupe">
                  {entry.summary}
                </p>
              </div>
              <div className="flex lg:col-span-2 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('journal-article', entry.slug)}
                  className="editorial-link h-fit cursor-pointer text-[13px] font-semibold tracking-[0.06em] text-espresso whitespace-nowrap"
                >
                  {entry.isOngoingStory ? 'Chapters' : 'Read'}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
