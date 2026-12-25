import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare } from 'lucide-react';
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  STUDIO_BRAND,
  TIMELINE_OPTIONS,
} from '../data/content';
import type { InquiryFormData, InquiryValidationErrors } from '../types/studio';
import {
  buildGeneralMailtoUrl,
  buildGeneralWhatsAppUrl,
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatInquirySummary,
  validateInquiry,
} from '../utils/studioLogic';

interface ContactPageProps {
  initialProjectType?: string;
}

export function ContactPage({ initialProjectType }: ContactPageProps) {
  const [form, setForm] = useState<InquiryFormData>({
    name: '',
    email: '',
    company: '',
    projectType: initialProjectType || '',
    description: '',
    budget: '',
    timeline: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [readyChannel, setReadyChannel] = useState<'none' | 'email' | 'whatsapp'>('none');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialProjectType) {
      setForm((prev) => ({ ...prev, projectType: initialProjectType }));
    }
  }, [initialProjectType]);

  const updateField = (field: keyof InquiryFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof InquiryValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (readyChannel !== 'none') {
      setReadyChannel('none');
    }
  };

  const handlePrepare = (channel: 'email' | 'whatsapp') => {
    const nextErrors = validateInquiry(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setReadyChannel('none');
      return;
    }
    setReadyChannel(channel);
  };

  const handleCopySummary = async () => {
    const summary = formatInquirySummary(form);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = buildMailtoUrl(STUDIO_BRAND.email, form);
  const whatsappHref = buildWhatsAppUrl(STUDIO_BRAND.whatsappInternational, form);
  const previewText = formatInquirySummary(form);

  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-espresso/12">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <p className="text-[12px] font-medium tracking-[0.14em] text-warm-taupe">
            Contact &amp; Inquiries
          </p>
          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.18] tracking-[-0.02em] text-espresso lg:col-span-7">
              Have something worth saying? Let's find the words.
            </h1>
            <p className="text-[15px] leading-[1.8] text-warm-taupe lg:col-span-5">
              Whether you have an idea waiting to take shape, a story that needs telling or a brand
              searching for its voice, EVE Creative Studio would love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details & General Inquiry */}
          <div className="lg:col-span-4">
            <h2 className="text-[12px] font-semibold tracking-[0.16em] text-warm-taupe">
              Direct Channels
            </h2>

            <div className="mt-6 space-y-6 border-t border-espresso/12 pt-6">
              <div>
                <p className="text-[12px] text-warm-taupe">Email</p>
                <a
                  href={buildGeneralMailtoUrl(STUDIO_BRAND.email)}
                  className="mt-1 inline-flex items-center gap-2 text-[17px] font-medium text-espresso transition-colors hover:text-warm-taupe"
                >
                  <span>{STUDIO_BRAND.email}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                </a>
              </div>

              <div>
                <p className="text-[12px] text-warm-taupe">WhatsApp</p>
                <a
                  href={buildGeneralWhatsAppUrl(STUDIO_BRAND.whatsappInternational)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-[17px] font-medium text-espresso tabular-nums transition-colors hover:text-warm-taupe"
                >
                  <span>{STUDIO_BRAND.whatsappDisplay}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-espresso/12 pt-8">
              <div className="flex flex-col gap-3">
                <a
                  href={`mailto:${STUDIO_BRAND.email}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] bg-espresso px-4 py-2.5 text-[13px] font-medium text-warm-ivory transition-all duration-200 hover:-translate-y-px hover:bg-dark-roast"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                  {STUDIO_BRAND.email}
                </a>
                <a
                  href={`https://wa.me/${STUDIO_BRAND.whatsappInternational}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] border border-espresso/25 bg-pure-white/50 px-4 py-2.5 text-[13px] font-medium text-espresso tabular-nums transition-all duration-200 hover:-translate-y-px hover:border-espresso/60 hover:bg-pure-white"
                >
                  <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
                  {STUDIO_BRAND.whatsappDisplay}
                </a>
              </div>
            </div>

            <p className="mt-10 text-[13px] leading-[1.75] text-warm-taupe">
              Open to brand commissions, editorial collaborations, and writing or brand
              communication opportunities.
            </p>
          </div>

          {/* Right Column: Validated Project Inquiry Builder */}
          <div className="lg:col-span-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handlePrepare('email');
              }}
              noValidate
              className="rounded-[24px] border border-espresso/12 bg-pure-white/75 p-7 md:p-10"
            >
              <div className="border-b border-espresso/12 pb-6">
                <h2 className="text-[22px] font-light text-espresso">Project Inquiry Form</h2>
                <p className="mt-2 text-[14px] leading-[1.7] text-warm-taupe">
                  Because this studio site runs without a stored form database, submitting validates
                  your brief and prepares a prefilled email or WhatsApp message that you send
                  directly—so your message always reaches EVE reliably.
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-[12px] font-semibold tracking-[0.06em] text-espresso"
                  >
                    Name <span className="text-dusty-rose">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="studio-input mt-2"
                  />
                  {errors.name && (
                    <p id="error-name" role="alert" className="mt-1.5 text-[12px] font-medium text-espresso">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-[12px] font-semibold tracking-[0.06em] text-espresso"
                  >
                    Email <span className="text-dusty-rose">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="studio-input mt-2"
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="mt-1.5 text-[12px] font-medium text-espresso">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-company"
                    className="block text-[12px] font-semibold tracking-[0.06em] text-espresso"
                  >
                    Company or brand <span className="font-normal text-warm-taupe">(optional)</span>
                  </label>
                  <input
                    id="inquiry-company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    placeholder="Organization or personal project"
                    className="studio-input mt-2"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-type"
                    className="block text-[12px] font-semibold tracking-[0.06em] text-espresso"
                  >
                    Project type <span className="text-dusty-rose">*</span>
                  </label>
                  <select
                    id="inquiry-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={(e) => updateField('projectType', e.target.value)}
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={errors.projectType ? 'error-type' : undefined}
                    className="studio-input mt-2"
                  >
                    <option value="">Select a project type</option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                    {form.projectType && !PROJECT_TYPES.includes(form.projectType) && (
                      <option value={form.projectType}>{form.projectType}</option>
                    )}
                  </select>
                  {errors.projectType && (
                    <p id="error-type" role="alert" className="mt-1.5 text-[12px] font-medium text-espresso">
                      {errors.projectType}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-budget"
                    className="block text-[12px] font-semibold tracking-[0.06em] text-espresso"
                  >
                    Budget range <span className="font-normal text-warm-taupe">(optional)</span>
                  </label>
                  <select
                    id="inquiry-budget"
                    name="budget"
                    value={form.budget}
                    onChange={(e) => updateField('budget', e.target.value)}
                    className="studio-input mt-2"
                  >
                    <option value="">Select budget range</option>
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-timeline"
                    className="block text-[12px] font-semibold tracking-[0.06em] text-espresso"
                  >
                    Expected timeline <span className="font-normal text-warm-taupe">(optional)</span>
                  </label>
                  <select
                    id="inquiry-timeline"
                    name="timeline"
                    value={form.timeline}
                    onChange={(e) => updateField('timeline', e.target.value)}
                    className="studio-input mt-2"
                  >
                    <option value="">Select timeline</option>
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="inquiry-description"
                  className="block text-[12px] font-semibold tracking-[0.06em] text-espresso"
                >
                  Project description <span className="text-dusty-rose">*</span>
                </label>
                <textarea
                  id="inquiry-description"
                  name="description"
                  rows={5}
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Share your goals, story, deliverables, or the role you would like to discuss."
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'error-description' : undefined}
                  className="studio-input mt-2 resize-y leading-[1.7]"
                />
                {errors.description && (
                  <p
                    id="error-description"
                    role="alert"
                    className="mt-1.5 text-[12px] text-espresso font-medium"
                  >
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Form Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[14px] bg-espresso px-6 py-3 text-[13px] font-medium tracking-[0.06em] text-warm-ivory transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-dark-roast"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                  Prepare Email Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => handlePrepare('whatsapp')}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[14px] border border-espresso/28 bg-pure-white/50 px-6 py-3 text-[13px] font-medium tracking-[0.06em] text-espresso transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:border-espresso/60 hover:bg-pure-white"
                >
                  <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
                  Prepare WhatsApp Message
                </button>
              </div>

              {/* Honest Ready-to-Send Preview */}
              {readyChannel !== 'none' && (
                <div
                  className="mt-8 rounded-[18px] border border-antique-gold/55 bg-warm-ivory p-6"
                  role="status"
                  aria-live="polite"
                  data-testid="inquiry-ready-panel"
                >
                  <p className="text-[13px] font-semibold text-espresso">
                    Your inquiry message is ready to send via{' '}
                    {readyChannel === 'email' ? 'email' : 'WhatsApp'}.
                  </p>
                  <p className="mt-1 text-[13px] text-warm-taupe">
                    Click the button below to open your{' '}
                    {readyChannel === 'email' ? 'default email client' : 'WhatsApp chat'} with every
                    detail prefilled.
                  </p>

                  <pre className="mt-4 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-[12px] border border-espresso/10 bg-pure-white p-4 font-sans text-[13px] leading-[1.65] text-espresso">
                    {previewText}
                  </pre>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {readyChannel === 'whatsapp' ? (
                      <>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="send-whatsapp-link"
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-[14px] bg-espresso px-5 py-2.5 text-[13px] font-medium text-warm-ivory transition-all duration-200 hover:-translate-y-px hover:bg-dark-roast"
                        >
                          <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
                          Open WhatsApp Chat
                        </a>
                        <a
                          href={mailtoHref}
                          data-testid="compose-email-link"
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-[14px] border border-espresso/28 bg-pure-white/50 px-5 py-2.5 text-[13px] font-medium text-espresso transition-all duration-200 hover:border-espresso/60 hover:bg-pure-white"
                        >
                          <Mail className="h-4 w-4" strokeWidth={1.5} />
                          Open Email App
                        </a>
                      </>
                    ) : (
                      <>
                        <a
                          href={mailtoHref}
                          data-testid="compose-email-link"
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-[14px] bg-espresso px-5 py-2.5 text-[13px] font-medium text-warm-ivory transition-all duration-200 hover:-translate-y-px hover:bg-dark-roast"
                        >
                          <Mail className="h-4 w-4" strokeWidth={1.5} />
                          Open Email App
                        </a>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="send-whatsapp-link"
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-[14px] border border-espresso/28 bg-pure-white/50 px-5 py-2.5 text-[13px] font-medium text-espresso transition-all duration-200 hover:border-espresso/60 hover:bg-pure-white"
                        >
                          <MessageSquare className="h-4 w-4" strokeWidth={1.5} />
                          Open WhatsApp Chat
                        </a>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[12px] px-4 py-2.5 text-[13px] font-medium text-warm-taupe transition-colors hover:bg-espresso/5 hover:text-espresso"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" strokeWidth={1.5} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" strokeWidth={1.5} />
                          Copy text
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
