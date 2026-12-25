import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/content';
import type { PageId } from '../types/studio';
import { EditorialImage } from '../components/EditorialImage';
import { ChapterReader } from '../components/ChapterReader';

interface ProjectDetailPageProps {
  slug?: string;
  onNavigate: (page: PageId, slug?: string) => void;
  onInquireService: (projectType: string) => void;
}

export function ProjectDetailPage({
  slug,
  onNavigate,
  onInquireService,
}: ProjectDetailPageProps) {
  const index = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PORTFOLIO_PROJECTS[index] : PORTFOLIO_PROJECTS[0];
  const nextProject =
    PORTFOLIO_PROJECTS[(index >= 0 ? index + 1 : 1) % PORTFOLIO_PROJECTS.length];

  return (
    <div>
      {/* Back bar */}
      <div className="border-b border-espresso/12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5 md:px-10">
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="editorial-link cursor-pointer text-[13px] font-medium tracking-[0.04em] text-warm-taupe hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Back to Portfolio
          </button>
          <span className="border-b border-dusty-rose/80 text-[12px] font-medium text-espresso/85">
            {project.status}
          </span>
        </div>
      </div>

      {/* Header */}
      <article className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <div className="max-w-3xl">
          <p className="text-[12px] text-warm-taupe tabular-nums">
            {project.index} <span aria-hidden="true">·</span> {project.category}{' '}
            <span aria-hidden="true">·</span> {project.format}
          </p>
          <h1 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-light leading-[1.18] tracking-[-0.02em] text-espresso">
            {project.title}
          </h1>
          {project.subtitleLabel && (
            <p className="mt-3 text-[13px] font-medium text-warm-taupe">
              {project.subtitleLabel}
            </p>
          )}
          <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.78] text-warm-taupe">
            {project.summary}
          </p>
          {project.tagline && (
            <p className="mt-5 inline-block border-b border-antique-gold/70 pb-1 text-[16px] italic text-espresso">
              “{project.tagline}”
            </p>
          )}
        </div>

        {/* Visual Frame if provided */}
        {project.image && (
          <div className="mt-12 max-w-4xl">
            <EditorialImage
              src={project.image}
              alt={project.imageAlt || project.title}
              label={project.title}
              aspectClass="aspect-[16/10]"
              radiusClass="rounded-[24px]"
              priority
            />
          </div>
        )}

        {/* Asymmetric Reading & Details Grid */}
        <div className="mt-14 grid gap-14 border-t border-espresso/12 pt-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {project.chapters && project.chapters.length > 0 && (
              <ChapterReader
                chapters={project.chapters}
                isOngoing={project.isOngoingStory}
              />
            )}

            {project.sampleBody.length > 0 && (
              <div>
                <h2 className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                  {project.sampleTitle ||
                    (project.classification === 'Original Work'
                      ? 'Original Writing'
                      : 'Concept Copy & Narrative')}
                </h2>
                <div
                  className={`mt-5 max-w-[65ch] space-y-6 ${
                    project.preserveLineBreaks
                      ? 'whitespace-pre-line rounded-[20px] border border-espresso/12 bg-pure-white/70 p-7 text-[18px] font-light italic leading-[2] text-espresso md:p-9'
                      : 'text-[16px] leading-[1.88] text-espresso/92'
                  }`}
                >
                  {project.sampleBody.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            {project.captions && project.captions.length > 0 && (
              <div>
                <h2 className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                  Social Caption Series
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-3">
                  {project.captions.map((caption) => (
                    <div
                      key={caption.number}
                      className="flex flex-col justify-between rounded-[18px] border border-espresso/12 bg-pure-white/75 p-5"
                    >
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe tabular-nums">
                        {caption.label}
                      </p>
                      <p className="mt-4 whitespace-pre-line text-[14px] leading-[1.75] text-espresso/92">
                        {caption.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.experienceElements && project.experienceElements.length > 0 && (
              <div>
                <h2 className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                  Experience Elements
                </h2>
                <div className="mt-5 divide-y divide-espresso/12 border-y border-espresso/12">
                  {project.experienceElements.map((el) => (
                    <div key={el.number} className="grid gap-3 py-5 sm:grid-cols-12">
                      <span className="text-[12px] font-medium text-warm-taupe tabular-nums sm:col-span-2">
                        {el.number}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="text-[16px] font-medium text-espresso">{el.title}</h3>
                        <p className="mt-1 text-[14px] leading-[1.7] text-warm-taupe">
                          {el.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(project.objective ||
              project.creativeDirection ||
              (project.creativeDirectionList && project.creativeDirectionList.length > 0) ||
              project.coreMessage) && (
              <div className="space-y-7 border-t border-espresso/12 pt-8">
                {project.objective && (
                  <div>
                    <h3 className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                      Creative Objective
                    </h3>
                    <p className="mt-2.5 max-w-[62ch] text-[15px] leading-[1.8] text-espresso/88">
                      {project.objective}
                    </p>
                  </div>
                )}
                {project.creativeDirection && (
                  <div>
                    <h3 className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                      Creative Direction
                    </h3>
                    <p className="mt-2.5 max-w-[62ch] text-[15px] leading-[1.8] text-warm-taupe">
                      {project.creativeDirection}
                    </p>
                  </div>
                )}
                {project.creativeDirectionList && project.creativeDirectionList.length > 0 && (
                  <div>
                    <h3 className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                      Creative Direction Notes
                    </h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[1.75] text-warm-taupe">
                      {project.creativeDirectionList.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {project.coreMessage && (
                  <div className="rounded-[16px] border border-espresso/12 bg-pure-white/60 p-6">
                    <h3 className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                      Core Message
                    </h3>
                    <p className="mt-2 text-[15px] italic leading-[1.75] text-espresso">
                      {project.coreMessage}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="border-t border-espresso/12 pt-8">
              <h3 className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                Context
              </h3>
              <p className="mt-3 max-w-[62ch] text-[14px] leading-[1.8] text-warm-taupe">
                {project.context}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <dl className="divide-y divide-espresso/12 border-y border-espresso/12">
              <div className="py-4">
                <dt className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
                  Classification
                </dt>
                <dd className="mt-1 inline-block border-b border-dusty-rose/80 text-[14px] font-medium text-espresso/85">
                  {project.classification}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
                  Category
                </dt>
                <dd className="mt-1 text-[14px] text-espresso">{project.category}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
                  Format
                </dt>
                <dd className="mt-1 text-[14px] text-espresso">{project.format}</dd>
              </div>
              {project.externalUrl && (
                <div className="py-4">
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-warm-taupe">
                    External Link
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-[14px] text-espresso"
                    >
                      View published piece
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-10">
              <h2 className="text-[12px] font-semibold tracking-[0.14em] text-warm-taupe">
                Details &amp; Scope
              </h2>
              <ul className="mt-4 space-y-4">
                {project.deliverables.map((item) => (
                  <li key={item.label} className="border-b border-espresso/10 pb-3.5">
                    <p className="text-[14px] font-medium text-espresso">{item.label}</p>
                    <p className="mt-1 text-[13px] leading-[1.6] text-warm-taupe">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onInquireService(project.category)}
              className="mt-8 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-espresso px-6 py-3 text-[13px] font-medium tracking-[0.06em] text-warm-ivory transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-dark-roast"
            >
              Discuss a {project.category.toLowerCase()} project
            </button>
          </aside>
        </div>

        {/* Next Entry */}
        <div className="mt-20 border-t border-espresso/15 pt-10">
          <p className="text-[12px] tracking-[0.14em] text-warm-taupe">Next Portfolio Work</p>
          <button
            type="button"
            onClick={() => onNavigate('project-detail', nextProject.slug)}
            className="mt-2 inline-flex cursor-pointer items-center gap-3 text-left text-[22px] font-light text-espresso transition-colors hover:text-warm-taupe"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="h-5 w-5 shrink-0" strokeWidth={1.5} />
          </button>
        </div>
      </article>
    </div>
  );
}
