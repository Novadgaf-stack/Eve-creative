import { ArrowRight, ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import {
  JOURNAL_ENTRIES,
  PORTFOLIO_PROJECTS,
  STUDIO_BRAND,
  STUDIO_IMAGES,
  STUDIO_SERVICES,
} from '../data/content';
import type { PageId } from '../types/studio';
import { BrandWordmark } from '../components/BrandWordmark';
import { EditorialImage } from '../components/EditorialImage';
import {
  buildGeneralMailtoUrl,
  buildGeneralWhatsAppUrl,
} from '../utils/studioLogic';

interface HomePageProps {
  onNavigate: (page: PageId, slug?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const serein = PORTFOLIO_PROJECTS.find((p) => p.slug === 'serein');
  const aurel = PORTFOLIO_PROJECTS.find((p) => p.slug === 'aurel-house');
  const sundayPeople = PORTFOLIO_PROJECTS.find((p) => p.slug === 'sunday-people');
  const morrow = PORTFOLIO_PROJECTS.find((p) => p.slug === 'morrow');
  const leadJournal = JOURNAL_ENTRIES[0];

  return (
    <div>
      {/* 1. Asymmetric Editorial Hero */}
      <section className="border-b border-espresso/12">
        <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20">
          <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="mb-10">
                  <BrandWordmark tone="dark" size="lg" />
                </div>

                <h1 className="max-w-xl text-[clamp(2.15rem,3.8vw,3.35rem)] font-light leading-[1.15] tracking-[-0.02em] text-espresso">
                  Words that stay. Stories that speak. Ideas that connect.
                </h1>

                <p className="mt-7 max-w-[46ch] text-[16px] leading-[1.74] text-warm-taupe">
                  EVE Creative Studio is a creative practice exploring the power of language,
                  storytelling and thoughtful communication. From intimate narratives to purposeful
                  brand expression, we create work that gives ideas meaning and a voice of their
                  own.
                </p>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="group inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[14px] bg-espresso px-7 py-3 text-[13px] font-medium tracking-[0.06em] text-warm-ivory whitespace-nowrap transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-dark-roast sm:w-auto"
                >
                  Explore the Work
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-[14px] border border-espresso/25 bg-pure-white/40 px-7 py-3 text-[13px] font-medium tracking-[0.06em] text-espresso whitespace-nowrap transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:border-espresso/60 hover:bg-pure-white/80 sm:w-auto"
                >
                  Start a Conversation
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px]">
                <EditorialImage
                  src={STUDIO_IMAGES.heroStillLife}
                  alt="Open warm ivory cotton-rag notebook with fountain pen, antique brass paperweight, and dried dusty rose stem on espresso wood"
                  label="EVE Creative Studio"
                  aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                  radiusClass="rounded-[28px]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Orientation Row */}
      <section className="border-b border-espresso/12 bg-pure-white/60" aria-label="Studio Overview">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-espresso/10 px-6 md:grid-cols-4 md:divide-x md:divide-y-0 md:px-10">
          <div className="py-6 pr-6 md:px-6 md:first:pl-0">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
              Core Focus
            </p>
            <p className="mt-1.5 text-[14px] font-medium text-espresso">
              Storytelling &amp; Writing
            </p>
          </div>
          <div className="py-6 pl-4 md:px-6">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
              Collections
            </p>
            <p className="mt-1.5 text-[14px] font-medium text-espresso">
              4 Original · 8 Concepts
            </p>
          </div>
          <div className="py-6 pr-6 md:px-6">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
              Writing Experience
            </p>
            <p className="mt-1.5 text-[14px] font-medium text-espresso tabular-nums">
              ~2.5 Years Practice
            </p>
          </div>
          <div className="py-6 pl-4 md:px-6 md:last:pr-0">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
              Direct Contact
            </p>
            <a
              href={buildGeneralMailtoUrl(STUDIO_BRAND.email)}
              className="mt-1.5 block truncate text-[14px] font-medium text-espresso hover:text-warm-taupe"
            >
              {STUDIO_BRAND.email}
            </a>
          </div>
        </div>
      </section>

      {/* 2. Studio Introduction Split */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <EditorialImage
              src={STUDIO_IMAGES.studioMaterials}
              alt="Warm ivory and taupe archival paper swatches beside a glass inkwell and silk ribbon"
              label="Studio Practice"
              aspectClass="aspect-[4/3]"
              radiusClass="rounded-[24px]"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium tracking-[0.14em] text-warm-taupe">
              Studio Introduction
            </p>
            <h2 className="mt-4 max-w-xl text-[clamp(1.75rem,3vw,2.5rem)] font-light leading-[1.24] text-espresso">
              {STUDIO_BRAND.tagline}
            </h2>
            <p className="mt-6 max-w-[60ch] text-[15px] leading-[1.8] text-warm-taupe">
              EVE Creative Studio operates at the intersection of writing, storytelling, brand
              communication, and creative concepts. Whether shaping a brand’s tone of voice,
              structuring an intimate event experience, or drafting reflective essays and fiction,
              the studio treats clarity and emotional intelligence as inseparable.
            </p>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.8] text-warm-taupe">
              Grounded in {STUDIO_BRAND.experienceSummary.toLowerCase()} Every piece inside this
              portfolio is honestly classified—separating original writing from self-initiated
              concept projects without inflated agency claims.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="editorial-link cursor-pointer text-[13px] font-semibold tracking-[0.06em] text-espresso"
              >
                Read about the studio
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dedicated "The Writing" Showcase — All 4 Original Works Directly Discoverable */}
      <section className="border-t border-espresso/12 bg-pure-white/60" data-testid="home-the-writing">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <div className="flex flex-col gap-6 border-b border-espresso/12 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                Original Work · Dedicated Reading Rooms
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-light leading-[1.2] text-espresso">
                The Writing
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('writing')}
              className="editorial-link cursor-pointer self-start text-[13px] font-semibold tracking-[0.06em] text-espresso md:self-auto"
            >
              Open The Writing collection
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {JOURNAL_ENTRIES.map((entry) => {
              const isFiction = entry.category === 'Serialized Fiction';
              const isPoem = entry.category === 'Poetry';

              return (
                <article
                  key={entry.slug}
                  className={`flex flex-col justify-between rounded-[22px] border p-7 transition-all duration-250 md:p-8 ${
                    isFiction
                      ? 'border-espresso/15 bg-dark-roast text-warm-ivory hover:border-antique-gold/50'
                      : isPoem
                        ? 'border-espresso/15 bg-pure-white hover:border-espresso/35'
                        : 'border-espresso/12 bg-warm-ivory/75 hover:border-espresso/32'
                  }`}
                >
                  <div>
                    <div
                      className={`flex flex-wrap items-center gap-2 text-[12px] ${
                        isFiction ? 'text-warm-ivory/70' : 'text-warm-taupe'
                      }`}
                    >
                      <span>{entry.category}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`border-b pb-0.5 font-medium ${
                          isFiction
                            ? 'border-antique-gold/75 text-warm-ivory'
                            : 'border-dusty-rose/80 text-espresso/85'
                        }`}
                      >
                        Original Work
                      </span>
                    </div>
                    <h3
                      className={`mt-4 text-[21px] font-light leading-[1.3] ${
                        isFiction ? 'text-warm-ivory' : 'text-espresso'
                      }`}
                    >
                      <a
                        href={`/writing/${entry.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('writing-detail', entry.slug);
                        }}
                        className="transition-opacity hover:opacity-80"
                      >
                        {entry.title}
                      </a>
                    </h3>
                    <p
                      className={`mt-3 text-[14px] leading-[1.75] ${
                        isFiction ? 'text-warm-ivory/78' : 'text-warm-taupe'
                      }`}
                    >
                      {entry.summary}
                    </p>
                  </div>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onNavigate('writing-detail', entry.slug)}
                      className={`editorial-link cursor-pointer text-[13px] font-semibold ${
                        isFiction ? 'text-warm-ivory' : 'text-espresso'
                      }`}
                    >
                      {isFiction
                        ? 'Open fiction reader'
                        : isPoem
                          ? 'Read full poem'
                          : 'Read full piece'}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Separate Concept Projects Preview */}
      <section className="border-t border-espresso/12">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-26">
          <div className="flex flex-col gap-6 border-b border-espresso/12 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-warm-taupe">
                Separate Collection · Self-Initiated Exercises
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-light leading-[1.2] text-espresso">
                Selected Concepts
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="editorial-link cursor-pointer self-start text-[13px] font-semibold tracking-[0.06em] text-espresso md:self-auto"
            >
              Explore all 8 concept projects
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            {serein && (
              <article className="group lg:col-span-7">
                <a
                  href={`/portfolio/${serein.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('project-detail', serein.slug);
                  }}
                  className="block"
                >
                  <EditorialImage
                    src={serein.image}
                    alt={serein.imageAlt || serein.title}
                    label={serein.title}
                    aspectClass="aspect-[4/3]"
                    radiusClass="rounded-[24px]"
                    hoverZoom
                  />
                  <div className="mt-5 flex flex-wrap items-center gap-2 text-[12px] text-warm-taupe">
                    <span className="tabular-nums">{serein.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{serein.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="border-b border-dusty-rose/80 font-medium text-espresso/85">
                      Self-Initiated Concept Project
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[23px] font-normal leading-[1.3] text-espresso transition-colors duration-200 group-hover:text-warm-taupe">
                    {serein.title}
                  </h3>
                  <p className="mt-2.5 max-w-[58ch] text-[15px] leading-[1.7] text-warm-taupe">
                    {serein.summary}
                  </p>
                </a>
              </article>
            )}

            {aurel && (
              <article className="group lg:col-span-5">
                <a
                  href={`/portfolio/${aurel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('project-detail', aurel.slug);
                  }}
                  className="block"
                >
                  <EditorialImage
                    src={aurel.image}
                    alt={aurel.imageAlt || aurel.title}
                    label={aurel.title}
                    aspectClass="aspect-[4/3] lg:aspect-[4/5] lg:max-h-[430px]"
                    radiusClass="rounded-[24px]"
                    hoverZoom
                  />
                  <div className="mt-5 flex flex-wrap items-center gap-2 text-[12px] text-warm-taupe">
                    <span className="tabular-nums">{aurel.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{aurel.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="border-b border-dusty-rose/80 font-medium text-espresso/85">
                      Self-Initiated Concept Project
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[21px] font-normal leading-[1.3] text-espresso transition-colors duration-200 group-hover:text-warm-taupe">
                    {aurel.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.75] text-warm-taupe">
                    {aurel.summary}
                  </p>
                </a>
              </article>
            )}
          </div>

          <div className="mt-16 grid gap-12 border-t border-espresso/12 pt-12 lg:grid-cols-12">
            {sundayPeople && (
              <article className="flex flex-col justify-between rounded-[22px] border border-espresso/12 bg-pure-white/75 p-8 md:p-10 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-warm-taupe">
                    <span className="tabular-nums">{sundayPeople.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sundayPeople.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="border-b border-dusty-rose/80 font-medium text-espresso/85">
                      Self-Initiated Concept Project
                    </span>
                  </div>
                  <h3 className="mt-4 text-[22px] font-light leading-[1.32] text-espresso">
                    {sundayPeople.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.75] text-warm-taupe">
                    {sundayPeople.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('project-detail', sundayPeople.slug)}
                  className="editorial-link mt-7 cursor-pointer self-start text-[13px] font-semibold tracking-[0.06em] text-espresso"
                >
                  Explore concept project
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </article>
            )}

            {morrow && (
              <article className="group lg:col-span-7">
                <a
                  href={`/portfolio/${morrow.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('project-detail', morrow.slug);
                  }}
                  className="grid gap-8 sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-6">
                    <EditorialImage
                      src={morrow.image}
                      alt={morrow.imageAlt || morrow.title}
                      label={morrow.title}
                      aspectClass="aspect-[4/3]"
                      radiusClass="rounded-[22px]"
                      hoverZoom
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-warm-taupe">
                      <span className="tabular-nums">{morrow.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{morrow.category}</span>
                    </div>
                    <h3 className="mt-3 text-[22px] font-normal leading-[1.3] text-espresso transition-colors group-hover:text-warm-taupe">
                      {morrow.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.75] text-warm-taupe">
                      {morrow.summary}
                    </p>
                    <p className="mt-4 inline-block border-b border-dusty-rose/80 text-[12px] font-medium text-espresso/85">
                      {morrow.classification}
                    </p>
                  </div>
                </a>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* 4. Services Overview — All 8 Disciplines */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-6 border-b border-espresso/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-medium tracking-[0.14em] text-warm-taupe">
              Services &amp; Capabilities
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.35rem)] font-light leading-[1.24] text-espresso">
              Eight disciplines shaped around clear communication
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="editorial-link cursor-pointer self-start text-[13px] font-semibold tracking-[0.06em] text-espresso md:self-auto"
          >
            Explore detailed services
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-4 grid divide-y divide-espresso/12 md:grid-cols-2 md:gap-x-12 md:divide-y-0">
          {STUDIO_SERVICES.map((service) => (
            <div
              key={service.id}
              className="grid grid-cols-12 gap-4 border-b border-espresso/12 py-7 md:py-8"
            >
              <span className="col-span-2 text-[12px] font-medium text-warm-taupe tabular-nums sm:col-span-1">
                {service.index}
              </span>
              <div className="col-span-10 sm:col-span-11">
                <h3 className="text-[18px] font-normal text-espresso">{service.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-warm-taupe">
                  {service.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Distinctive Creative Philosophy Band */}
      <section className="mx-auto max-w-6xl px-6 pb-8 md:px-10">
        <div className="rounded-[28px] border border-espresso/12 bg-pure-white/75 px-8 py-14 md:px-14 md:py-18">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                Creative Philosophy
              </p>
              <h2 className="mt-3 text-[clamp(1.6rem,2.6vw,2.15rem)] font-light leading-[1.28] text-espresso">
                Clarity over volume. Emotion without noise.
              </h2>
            </div>
            <div className="space-y-4 text-[15px] leading-[1.85] text-warm-taupe lg:col-span-8 lg:border-l lg:border-espresso/12 lg:pl-12">
              <p>
                Strong communication does not need to shout to be remembered. Most enduring
                stories, brand voices, and essays succeed because someone slowed down long enough
                to notice what was actually true—and chose the exact words to hold it.
              </p>
              <p>
                That principle guides every project at EVE Creative Studio: pay attention first,
                write with emotional honesty, and edit until every remaining line earns its place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Journal & Studio Desk Split */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-14 border-t border-espresso/12 pt-14 md:grid-cols-12">
          <div className="flex flex-col justify-between md:col-span-7">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-warm-taupe">
                Featured in The Writing · Original Work
              </p>
              <h2 className="mt-3 text-[25px] font-light leading-[1.3] text-espresso">
                {leadJournal.title}
              </h2>
              <p className="mt-3 text-[12px] text-warm-taupe">
                {leadJournal.category} <span aria-hidden="true">·</span> {leadJournal.readTime}
              </p>
              <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.8] text-warm-taupe">
                {leadJournal.summary}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('writing-detail', leadJournal.slug)}
                className="editorial-link cursor-pointer text-[13px] font-semibold tracking-[0.06em] text-espresso"
              >
                Open reading room
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('writing')}
                className="text-[13px] tracking-[0.04em] text-warm-taupe transition-colors hover:text-espresso"
              >
                All 4 works in The Writing
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between border-t border-espresso/15 pt-10 md:col-span-5 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                Interactive Workspace
              </p>
              <h2 className="mt-3 text-[22px] font-light leading-[1.3] text-espresso">
                Studio Desk
              </h2>
              <p className="mt-4 text-[14px] leading-[1.75] text-warm-taupe">
                Shape a raw project brief, pressure-test brand messaging, or refine draft copy in
                a quiet editorial workspace before starting a conversation.
              </p>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('studio-desk')}
                className="editorial-link cursor-pointer text-[13px] font-semibold tracking-[0.06em] text-espresso"
              >
                Open Studio Desk
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Closing Contact Invitation — Soft Architectural Dark Roast Band */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-10 md:pb-24">
        <div className="rounded-[28px] bg-dark-roast px-8 py-16 text-warm-ivory md:rounded-[32px] md:px-14 md:py-22">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.16em] text-antique-gold">
              Contact &amp; Commissions
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-light leading-[1.18] tracking-[-0.01em] text-warm-ivory">
              Have something worth saying? Let’s find the words.
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.78] text-warm-ivory/75">
              Reach out for copywriting, brand storytelling, creative writing commissions, content
              concepts, event planning, or collaborative roles.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={buildGeneralMailtoUrl(STUDIO_BRAND.email)}
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-[14px] bg-warm-ivory px-7 py-3 text-[13px] font-semibold tracking-[0.06em] text-dark-roast transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-pure-white"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                Send an Email
              </a>
              <a
                href={buildGeneralWhatsAppUrl(STUDIO_BRAND.whatsappInternational)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-[14px] border border-warm-ivory/30 bg-warm-ivory/5 px-7 py-3 text-[13px] font-medium tracking-[0.06em] text-warm-ivory transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:border-warm-ivory hover:bg-warm-ivory/12"
              >
                <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
