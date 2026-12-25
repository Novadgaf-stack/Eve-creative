import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { JOURNAL_CATEGORIES, JOURNAL_ENTRIES } from '../data/content';
import type { JournalCategory, PageId } from '../types/studio';
import { filterJournalEntries } from '../utils/studioLogic';

interface WritingPageProps {
  onNavigate: (page: PageId, slug?: string) => void;
}

const FORMAT_LABELS: Record<string, string> = {
  Article: 'Digital Literary Publication · Article',
  Poetry: 'Poetry Publication · Line Breaks Preserved',
  'Romantic Prose': 'Short Literary Prose · Suggested Title',
  'Serialized Fiction': 'Serialized Fiction · Ongoing Story',
};

export function WritingPage({ onNavigate }: WritingPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<JournalCategory>('All');
  const filtered = filterJournalEntries(JOURNAL_ENTRIES, selectedCategory);

  return (
    <div>
      {/* Literary Masthead */}
      <section className="border-b border-espresso/12">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <p className="text-[12px] font-medium tracking-[0.16em] text-warm-taupe">
            Original Collection
          </p>
          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.12] tracking-[0.04em] text-espresso lg:col-span-6">
              THE WRITING
            </h1>
            <div className="space-y-4 text-[15px] leading-[1.82] text-warm-taupe lg:col-span-6">
              <p>
                Words have a way of staying with us. Sometimes they express what we cannot say
                aloud. Sometimes they give shape to questions, memories and feelings we are still
                trying to understand.
              </p>
              <p>
                This collection brings together original articles, poetry, prose and fiction
                written by EVE.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-espresso/12 bg-pure-white/55">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-10">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter original writing by form"
          >
            {JOURNAL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] cursor-pointer rounded-[10px] border px-3.5 py-1.5 text-[12px] font-medium tracking-[0.025em] whitespace-nowrap transition-all duration-200 ${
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

          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="editorial-link cursor-pointer text-[12.5px] font-medium text-warm-taupe hover:text-espresso"
          >
            Selected Concepts (Separate Collection)
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </section>

      {/* 4 Individual Original Work Entries */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-22">
        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((entry) => {
            const isPoem = entry.category === 'Poetry';
            const isFiction = entry.category === 'Serialized Fiction';

            return (
              <article
                key={entry.slug}
                className={`group flex flex-col justify-between rounded-[24px] border p-8 transition-all duration-250 md:p-10 ${
                  isPoem
                    ? 'border-espresso/16 bg-pure-white hover:border-espresso/35'
                    : isFiction
                      ? 'border-espresso/14 bg-dark-roast text-warm-ivory hover:border-antique-gold/50'
                      : 'border-espresso/14 bg-pure-white/65 hover:border-espresso/32'
                }`}
              >
                <div>
                  <div
                    className={`flex flex-wrap items-center gap-2 text-[12px] ${
                      isFiction ? 'text-warm-ivory/70' : 'text-warm-taupe'
                    }`}
                  >
                    <span className="tabular-nums">{entry.issue}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.category}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`border-b pb-0.5 font-medium ${
                        isFiction
                          ? 'border-antique-gold/70 text-warm-ivory'
                          : 'border-dusty-rose/80 text-espresso/85'
                      }`}
                    >
                      Original Work
                    </span>
                  </div>

                  <h2
                    className={`mt-5 text-[clamp(1.45rem,2.3vw,1.9rem)] font-light leading-[1.28] ${
                      isFiction ? 'text-warm-ivory' : 'text-espresso'
                    }`}
                  >
                    <a
                      href={`/writing/${entry.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('writing-detail', entry.slug);
                      }}
                      className="transition-opacity duration-200 group-hover:opacity-80"
                    >
                      {entry.title}
                    </a>
                  </h2>

                  <p
                    className={`mt-2 text-[12px] ${
                      isFiction ? 'text-antique-gold' : 'text-warm-taupe'
                    }`}
                  >
                    {FORMAT_LABELS[entry.category] || entry.subtitleLabel}
                  </p>

                  {isPoem ? (
                    <p className="mt-6 whitespace-pre-line border-t border-espresso/12 pt-6 text-[15px] font-light italic leading-[1.9] text-espresso">
                      {entry.body[0].split('\n').slice(0, 4).join('\n')}
                    </p>
                  ) : (
                    <p
                      className={`mt-6 border-t pt-6 text-[14.5px] leading-[1.82] ${
                        isFiction
                          ? 'border-warm-ivory/15 text-warm-ivory/80'
                          : 'border-espresso/12 text-warm-taupe'
                      }`}
                    >
                      {entry.body[0]}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('writing-detail', entry.slug)}
                    className={`inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[14px] px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] transition-all duration-200 hover:-translate-y-px ${
                      isFiction
                        ? 'bg-warm-ivory text-dark-roast hover:bg-pure-white'
                        : 'bg-espresso text-warm-ivory hover:bg-dark-roast'
                    }`}
                  >
                    <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                    {isFiction ? 'Open Story Page' : isPoem ? 'Read Full Poem' : 'Read Full Piece'}
                  </button>
                  <span
                    className={`text-[12px] ${
                      isFiction ? 'text-warm-ivory/60' : 'text-warm-taupe'
                    }`}
                  >
                    {entry.readTime}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
