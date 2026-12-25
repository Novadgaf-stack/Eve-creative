import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { FictionChapter } from '../types/studio';

interface ChapterReaderProps {
  chapters: FictionChapter[];
  isOngoing?: boolean;
}

export function ChapterReader({ chapters, isOngoing = false }: ChapterReaderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = chapters[activeIndex] || chapters[0];

  if (!current) return null;

  const canGoPrev = activeIndex > 0;
  const canGoNext = activeIndex < chapters.length - 1;

  return (
    <div
      className="rounded-[22px] border border-espresso/14 bg-pure-white/75 p-6 md:p-9"
      data-testid="chapter-reader"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-espresso/12 pb-5">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
            Serialized Fiction Reader
          </p>
          <p className="mt-1 text-[14px] text-espresso">
            {chapters.length} chapters
            {isOngoing ? ' · Ongoing story' : ''}
          </p>
        </div>
        {isOngoing && (
          <span className="border-b border-dusty-rose/80 pb-0.5 text-[12px] font-medium text-espresso/85">
            Ongoing Series
          </span>
        )}
      </div>

      {/* Chapter selector tabs */}
      <div
        className="mt-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Select a chapter"
      >
        {chapters.map((chapter, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={chapter.number}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`chapter-tab-${chapter.number}`}
              onClick={() => setActiveIndex(idx)}
              className={`min-h-[40px] cursor-pointer rounded-[12px] border px-4 py-2 text-[12px] font-medium tracking-[0.04em] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active
                  ? 'border-espresso bg-espresso text-warm-ivory'
                  : 'border-espresso/16 bg-warm-ivory/65 text-warm-taupe hover:border-espresso/45 hover:text-espresso'
              }`}
            >
              Ch. {chapter.number}
            </button>
          );
        })}
      </div>

      {/* Active Chapter Panel */}
      <div
        className="mt-7 rounded-[18px] border border-espresso/10 bg-warm-ivory/55 p-6 md:p-8"
        role="tabpanel"
        data-testid="chapter-active-panel"
      >
        <p className="text-[12px] font-medium tracking-[0.12em] text-warm-taupe tabular-nums">
          Chapter {String(current.number).padStart(2, '0')} of {String(chapters.length).padStart(2, '0')}
        </p>
        <h3 className="mt-2.5 text-[22px] font-light leading-[1.3] text-espresso">
          {current.title}
        </h3>
        {current.summary && (
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.85] text-espresso/90">
            {current.summary}
          </p>
        )}
        {current.body && current.body.length > 0 && (
          <div className="mt-6 space-y-5 border-t border-espresso/12 pt-6 text-[16px] leading-[1.9] text-espresso/92">
            {current.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        )}
      </div>

      {/* Previous / Next Navigation */}
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-espresso/12 pt-5">
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
          disabled={!canGoPrev}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[12px] border border-espresso/20 px-4 py-2 text-[12px] font-medium text-espresso transition-all duration-200 hover:border-espresso/55 hover:bg-warm-ivory disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          Previous Chapter
        </button>

        <span className="text-[12px] text-warm-taupe tabular-nums">
          {activeIndex + 1} / {chapters.length}
        </span>

        <button
          type="button"
          onClick={() => setActiveIndex((prev) => Math.min(chapters.length - 1, prev + 1))}
          disabled={!canGoNext}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[12px] border border-espresso/20 px-4 py-2 text-[12px] font-medium text-espresso transition-all duration-200 hover:border-espresso/55 hover:bg-warm-ivory disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next Chapter
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
