import { useState } from 'react';
import { ArrowRight, Check, Copy, Loader2 } from 'lucide-react';
import type { PageId } from '../types/studio';
import { validateStudioInput } from '../utils/studioLogic';

interface StudioDeskPageProps {
  onNavigate: (page: PageId) => void;
}

type DeskMode = 'brief' | 'refine' | 'captions';

interface DeskResult {
  output: string;
  thinkingSummary?: string;
  modelLabel: string;
}

export function StudioDeskPage({ onNavigate }: StudioDeskPageProps) {
  const [mode, setMode] = useState<DeskMode>('brief');
  const [input, setInput] = useState('');
  const [tone, setTone] = useState('Thoughtful & restrained');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DeskResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleModeChange = (next: DeskMode) => {
    setMode(next);
    setError(null);
    setResult(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateStudioInput(input, 12, 3000);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    const endpoint = mode === 'brief' ? '/api/studio/brief' : '/api/studio/refine';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: input.trim(),
          mode,
          tone,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(
          data.error ||
            'The editorial desk could not complete this request right now. Please try again.'
        );
        return;
      }

      if (!data.output) {
        setError('No editorial response was returned. Please refine your prompt and try again.');
        return;
      }

      setResult({
        output: data.output,
        thinkingSummary: data.thinkingSummary,
        modelLabel: data.modelLabel || 'Editorial Assistant',
      });
    } catch {
      setError('Unable to reach the studio server. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.output) return;
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const placeholders: Record<DeskMode, string> = {
    brief:
      'Describe your idea, brand, event, or story goal—for example: “Launching a small ceramics label focused on calm daily rituals. Need a brand origin angle and key messaging themes.”',
    refine:
      'Paste a draft paragraph, poem, website introduction, or essay excerpt to receive honest notes on clarity, rhythm, voice, and an edited revision.',
    captions:
      'Share a topic, announcement, or excerpt and receive five crisp, non-cliché caption and headline options.',
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-espresso/12">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
          <p className="text-[12px] font-medium tracking-[0.14em] text-antique-gold">
            Studio Desk
          </p>
          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-light leading-[1.18] tracking-[-0.02em] text-espresso lg:col-span-7">
              An editorial workspace for shaping briefs, drafts, and headlines.
            </h1>
            <p className="text-[15px] leading-[1.8] text-warm-taupe lg:col-span-5">
              Prepare clearer project ideas or test voice adjustments before collaborating with EVE
              Creative Studio. Powered by live server-side Gemini editorial models.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Studio Desk modes"
              className="flex flex-col gap-1.5 rounded-[20px] border border-espresso/12 bg-pure-white/60 p-2"
            >
              {(
                [
                  {
                    id: 'brief',
                    title: '01. Strategy & Story Brief',
                    detail: 'Deep-thinking narrative angle, messaging pillars, and deliverable outline.',
                  },
                  {
                    id: 'refine',
                    title: '02. Editorial Draft Review',
                    detail: 'Critique on voice, pacing, clarity, and a tightened revision.',
                  },
                  {
                    id: 'captions',
                    title: '03. Fast Headline & Caption Options',
                    detail: 'Five distinct, restrained phrasing options generated quickly.',
                  },
                ] as Array<{ id: DeskMode; title: string; detail: string }>
              ).map((item) => {
                const active = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleModeChange(item.id)}
                    className={`cursor-pointer rounded-[12px] px-4 py-4 text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? 'bg-espresso text-warm-ivory'
                        : 'text-espresso hover:bg-warm-ivory/80'
                    }`}
                  >
                    <p className="text-[14px] font-semibold tracking-[0.02em]">{item.title}</p>
                    <p
                      className={`mt-1.5 text-[13px] leading-[1.6] ${
                        active ? 'text-warm-ivory/80' : 'text-warm-taupe'
                      }`}
                    >
                      {item.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <label
                htmlFor="desk-tone"
                className="block text-[12px] font-semibold tracking-[0.06em] text-espresso"
              >
                Preferred tonal register
              </label>
              <select
                id="desk-tone"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="studio-input mt-2"
              >
                <option value="Thoughtful & restrained">Thoughtful &amp; restrained</option>
                <option value="Warm & conversational">Warm &amp; conversational</option>
                <option value="Literary & poetic">Literary &amp; poetic</option>
                <option value="Clear & direct for business">Clear &amp; direct for business</option>
              </select>
            </div>

            <p className="mt-8 text-[13px] leading-[1.7] text-warm-taupe">
              Ready to work with a human creative partner? Bring your draft notes straight into a
              project conversation.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="editorial-link mt-3 cursor-pointer text-[13px] font-semibold tracking-[0.06em] text-espresso"
            >
              Start a project inquiry
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Input & Output */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[24px] border border-espresso/12 bg-pure-white/80 p-7 md:p-9"
              noValidate
            >
              <label
                htmlFor="desk-input"
                className="block text-[12px] font-semibold tracking-[0.06em] text-espresso"
              >
                {mode === 'brief'
                  ? 'Your idea or project context'
                  : mode === 'refine'
                    ? 'Draft excerpt to review'
                    : 'Topic or announcement notes'}
              </label>
              <textarea
                id="desk-input"
                rows={7}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={placeholders[mode]}
                className="studio-input mt-3 resize-y leading-[1.75]"
              />

              <div className="mt-2 flex items-center justify-between text-[12px] text-warm-taupe">
                <span>Maximum 3,000 characters</span>
                <span className="tabular-nums">{input.length} / 3000</span>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-[12px] border border-dusty-rose/55 bg-dusty-rose/12 px-4 py-3 text-[13px] leading-[1.6] text-espresso"
                >
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[14px] bg-espresso px-6 py-3 text-[13px] font-medium tracking-[0.06em] text-warm-ivory transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-dark-roast disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />}
                  {loading
                    ? 'Working on draft…'
                    : mode === 'brief'
                      ? 'Draft Story Brief'
                      : mode === 'refine'
                        ? 'Review & Refine Draft'
                        : 'Generate 5 Options'}
                </button>
                {input && !loading && (
                  <button
                    type="button"
                    onClick={() => {
                      setInput('');
                      setError(null);
                      setResult(null);
                    }}
                    className="cursor-pointer rounded-[10px] px-3 py-2 text-[13px] text-warm-taupe transition-colors hover:bg-espresso/5 hover:text-espresso"
                  >
                    Clear
                  </button>
                )}
              </div>
            </form>

            {result && (
              <div
                className="mt-8 rounded-[20px] border border-espresso/12 bg-warm-ivory p-7 md:p-9"
                data-testid="studio-desk-output"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-espresso/12 pb-4">
                  <p className="text-[12px] font-semibold tracking-[0.12em] text-antique-gold">
                    Editorial Output <span aria-hidden="true">·</span> {result.modelLabel}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-warm-taupe transition-colors hover:text-espresso"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Copy output
                      </>
                    )}
                  </button>
                </div>

                {result.thinkingSummary && (
                  <details className="mt-5 border-b border-espresso/12 pb-4">
                    <summary className="cursor-pointer text-[12px] font-medium tracking-[0.06em] text-warm-taupe hover:text-espresso">
                      View editorial reasoning notes
                    </summary>
                    <p className="mt-3 whitespace-pre-wrap text-[13px] leading-[1.7] text-warm-taupe">
                      {result.thinkingSummary}
                    </p>
                  </details>
                )}

                <div className="mt-6 whitespace-pre-wrap text-[15px] leading-[1.85] text-espresso">
                  {result.output}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
