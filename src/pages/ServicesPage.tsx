import { ArrowUpRight } from 'lucide-react';
import { STUDIO_SERVICES } from '../data/content';
import type { PageId } from '../types/studio';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onInquireService: (projectType: string) => void;
}

export function ServicesPage({ onNavigate, onInquireService }: ServicesPageProps) {
  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-espresso/12">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <p className="text-[12px] font-medium tracking-[0.14em] text-warm-taupe">
            Services &amp; Capabilities
          </p>
          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.18] tracking-[-0.02em] text-espresso lg:col-span-7">
              Eight creative disciplines grounded in clarity and voice.
            </h1>
            <p className="text-[15px] leading-[1.8] text-warm-taupe lg:col-span-5">
              Thoughtful writing, narrative positioning, literary craft, content direction, and
              event concepts—each designed to communicate something specific and worth remembering.
            </p>
          </div>
        </div>
      </section>

      {/* Numbered Editorial Services List */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="divide-y divide-espresso/12 border-y border-espresso/12">
          {STUDIO_SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className={`grid gap-6 rounded-[18px] px-5 py-9 transition-colors duration-250 hover:bg-pure-white/70 lg:grid-cols-12 lg:items-start lg:gap-8 md:px-7 ${
                idx % 2 === 1 ? 'bg-pure-white/35' : ''
              }`}
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="text-[13px] font-medium text-warm-taupe tabular-nums">
                  {service.index}
                </span>
                <div>
                  <h2 className="text-[21px] font-normal leading-[1.3] text-espresso">
                    {service.title}
                  </h2>
                  <p className="mt-1 text-[12px] tracking-[0.04em] text-warm-taupe">
                    {service.discipline}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="max-w-[58ch] text-[15px] leading-[1.78] text-warm-taupe">
                  {service.summary}
                </p>
                <p className="mt-3 text-[13px] leading-[1.68] text-espresso/85">
                  <span className="font-semibold text-espresso">Focus: </span>
                  {service.focus}
                </p>
              </div>

              <div className="flex lg:col-span-2 lg:justify-end lg:pt-1">
                <button
                  type="button"
                  onClick={() => onInquireService(service.inquiryType)}
                  className="editorial-link h-fit cursor-pointer text-[12px] font-semibold tracking-[0.06em] text-espresso whitespace-nowrap"
                  aria-label={`Inquire about ${service.title}`}
                >
                  Inquire
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Invitation */}
      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-10 md:pb-24">
        <div className="flex flex-col gap-6 rounded-[28px] bg-dark-roast px-8 py-14 text-warm-ivory md:flex-row md:items-center md:justify-between md:rounded-[32px] md:px-14 md:py-16">
          <div>
            <h2 className="text-[24px] font-light text-warm-ivory">
              Not sure which scope fits your idea?
            </h2>
            <p className="mt-2 text-[14px] text-warm-ivory/75">
              Shape a quick brief inside Studio Desk or reach out directly to discuss your goals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('studio-desk')}
              className="inline-flex min-h-[48px] cursor-pointer items-center rounded-[14px] border border-warm-ivory/30 bg-warm-ivory/5 px-6 py-2.5 text-[13px] font-medium tracking-[0.06em] text-warm-ivory transition-all duration-200 hover:border-warm-ivory hover:bg-warm-ivory/12"
            >
              Open Studio Desk
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[48px] cursor-pointer items-center rounded-[14px] bg-warm-ivory px-6 py-2.5 text-[13px] font-semibold tracking-[0.06em] text-dark-roast transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-pure-white"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
