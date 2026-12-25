import { ArrowRight } from 'lucide-react';
import { STUDIO_BRAND, STUDIO_IMAGES } from '../data/content';
import type { PageId } from '../types/studio';
import { EditorialImage } from '../components/EditorialImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Opening Split */}
      <section className="border-b border-espresso/12">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium tracking-[0.14em] text-warm-taupe">
                About the Studio
              </p>
              <h1 className="mt-4 max-w-2xl text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.18] tracking-[-0.02em] text-espresso">
                Creativity begins with paying attention.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.8] text-warm-taupe">
                Independent creative writing and storytelling studio grounded in{' '}
                {STUDIO_BRAND.experienceSummary.toLowerCase()}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Exact Supplied About Copy & Material Frame */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <EditorialImage
              src={STUDIO_IMAGES.studioMaterials}
              alt="Archival paper swatches, dark glass inkwell, linen cloth, and silk ribbon in studio light"
              label="Studio Practice"
              aspectClass="aspect-[4/3]"
              radiusClass="rounded-[24px]"
            />
          </div>

          <div className="lg:col-span-7">
            <div className="max-w-[60ch] space-y-6 text-[17px] font-light leading-[1.9] text-espresso/92">
              <p>
                At EVE Creative Studio, creativity is more than the ability to put words together.
                It is the ability to understand what needs to be said, recognise the feeling behind
                an idea and find the right way to express it.
              </p>
              <p>
                Our work moves between storytelling, writing, brand communication and creative
                exploration.
              </p>
              <p>
                We believe good writing should do more than fill a page. It should make people
                pause, understand, remember and feel something.
              </p>
              <p>
                With approximately 2.5 years of writing experience, EVE brings curiosity,
                imagination and an intentional approach to every creative project.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('writing')}
                className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[14px] bg-espresso px-6 py-3 text-[13px] font-medium tracking-[0.06em] text-warm-ivory transition-all duration-250 hover:-translate-y-px hover:bg-dark-roast"
              >
                Read The Writing
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] cursor-pointer items-center rounded-[14px] border border-espresso/25 bg-pure-white/45 px-6 py-3 text-[13px] font-medium tracking-[0.06em] text-espresso transition-all duration-250 hover:-translate-y-px hover:border-espresso/60 hover:bg-pure-white/85"
              >
                Start a Conversation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
