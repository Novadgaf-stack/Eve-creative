import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/content';
import type { PageId, PortfolioCategory } from '../types/studio';
import { filterPortfolioProjects } from '../utils/studioLogic';
import { EditorialImage } from '../components/EditorialImage';

interface PortfolioPageProps {
  onNavigate: (page: PageId, slug?: string) => void;
}

export function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const filtered = filterPortfolioProjects(
    PORTFOLIO_PROJECTS,
    selectedCategory,
    'Self-Initiated Concept Project'
  );

  return (
    <div>
      {/* Portfolio Header — Strictly Separate Collection: SELECTED CONCEPTS */}
      <section className="border-b border-espresso/12">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <p className="text-[12px] font-medium tracking-[0.16em] text-warm-taupe">
            Self-Initiated Concept Projects
          </p>
          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.12] tracking-[0.03em] text-espresso lg:col-span-6">
              SELECTED CONCEPTS
            </h1>
            <p className="text-[15px] leading-[1.82] text-warm-taupe lg:col-span-6">
              A collection of creative explorations developed to demonstrate storytelling, brand
              communication, creative direction and content development.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-[13px] text-warm-taupe">
            <span>Every entry below is a self-initiated concept exercise, not commissioned client work.</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('writing')}
              className="editorial-link cursor-pointer font-medium text-espresso"
            >
              Read original manuscripts in The Writing
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter Row */}
      <section className="border-b border-espresso/12 bg-pure-white/55">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 lg:flex-row lg:items-center lg:justify-between md:px-10">
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:flex-nowrap lg:overflow-x-auto lg:pb-0"
            role="group"
            aria-label="Filter concept projects by category"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[36px] shrink-0 cursor-pointer rounded-[10px] border px-2.5 py-1.5 text-[11px] font-medium tracking-[0.015em] whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'border-espresso bg-espresso text-warm-ivory'
                      : 'border-espresso/15 bg-pure-white/50 text-warm-taupe hover:border-espresso/45 hover:bg-pure-white hover:text-espresso'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p
            className="shrink-0 whitespace-nowrap text-[12px] text-warm-taupe tabular-nums"
            data-testid="portfolio-count"
          >
            Showing {filtered.length} {filtered.length === 1 ? 'concept' : 'concepts'}
          </p>
        </div>
      </section>

      {/* 8 Self-Initiated Concept Projects ONLY */}
      <section className="mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-16">
        <div className="divide-y divide-espresso/15 border-b border-espresso/15">
          {filtered.map((project, idx) => {
            const reverse = idx % 2 === 1;

            return (
              <article key={project.slug} className="py-12 first:pt-4 md:py-16">
                <div className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
                    <a
                      href={`/portfolio/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('project-detail', project.slug);
                      }}
                      className="block"
                    >
                      <EditorialImage
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        label={project.title}
                        aspectClass="aspect-[4/3]"
                        radiusClass="rounded-[24px]"
                        hoverZoom
                      />
                    </a>
                  </div>

                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.08em] text-warm-taupe">
                      <span className="tabular-nums">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-espresso/85">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="border-b border-dusty-rose/80 pb-0.5 font-medium text-espresso/80">
                        SELF-INITIATED CONCEPT PROJECT
                      </span>
                    </div>

                    <h2 className="mt-3.5 text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-[1.22] text-espresso">
                      <a
                        href={`/portfolio/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('project-detail', project.slug);
                        }}
                        className="transition-colors hover:text-warm-taupe"
                      >
                        {project.title}
                      </a>
                    </h2>

                    <p className="mt-3.5 max-w-[60ch] text-[15px] leading-[1.78] text-warm-taupe">
                      {project.summary}
                    </p>

                    {project.tagline && (
                      <p className="mt-4 text-[14px] italic text-espresso/85">
                        “{project.tagline}”
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => onNavigate('project-detail', project.slug)}
                      className="editorial-link mt-7 cursor-pointer text-[13px] font-semibold tracking-[0.06em] text-espresso"
                    >
                      Read complete concept
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
