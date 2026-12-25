import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(express.json({ limit: '100kb' }));

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function validateTextField(raw: unknown, minLength: number, maxLength: number): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (trimmed.length < minLength || trimmed.length > maxLength) return null;
  return trimmed;
}

function extractThoughtSummary(steps: unknown): string | undefined {
  if (!Array.isArray(steps)) return undefined;
  const parts: string[] = [];
  for (const step of steps) {
    if (
      step &&
      typeof step === 'object' &&
      'type' in step &&
      (step as { type?: string }).type === 'thought' &&
      'summary' in step
    ) {
      const summary = (step as { summary?: Array<{ type?: string; text?: string }> }).summary;
      if (Array.isArray(summary)) {
        const text = summary
          .filter((block) => block && block.type === 'text' && typeof block.text === 'string')
          .map((block) => block.text)
          .join('');
        if (text.trim()) parts.push(text.trim());
      }
    }
  }
  return parts.length > 0 ? parts.join('\n\n') : undefined;
}

function handleGeminiError(err: unknown, res: express.Response) {
  const message = err instanceof Error ? err.message : 'Unexpected editorial API error.';
  if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
    res.status(403).json({
      error:
        'The configured Gemini API key could not access this request. Please verify your API key in Settings > Secrets.',
    });
    return;
  }
  if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
    res.status(429).json({
      error:
        'The editorial desk has temporarily reached its usage limit. Please wait a moment and try again.',
    });
    return;
  }
  res.status(500).json({
    error: 'Unable to complete the editorial request right now. Please try again shortly.',
  });
}

app.post('/api/studio/brief', async (req, res) => {
  const input = validateTextField(req.body?.input, 12, 3000);
  const tone =
    typeof req.body?.tone === 'string' ? req.body.tone.trim().slice(0, 80) : 'Thoughtful & restrained';

  if (!input) {
    res.status(400).json({
      error: 'Please enter between 12 and 3,000 characters describing your idea or brief.',
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Studio Desk is waiting for a configured GEMINI_API_KEY on the server. Add one in Settings > Secrets, or reach out directly via Contact.',
    });
    return;
  }

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: [
        'You are the senior editorial strategist at EVE Creative Studio—a luxury literary creative studio focused on storytelling, copywriting, branding, content creation, and intimate event experiences.',
        `Respond in a ${tone} voice.`,
        'Never use cliché marketing fluff such as "elevate your brand", "where creativity meets innovation", or "unforgettable experiences".',
        'Avoid Markdown hashes (#) or excessive asterisks; use clear plain-text headings and concise numbered lines.',
        'Structure the response into: (1) Core Narrative Angle, (2) Audience & Emotional Tension, (3) Three Messaging Pillars, and (4) Recommended Studio Deliverables.',
        'Do not invent statistics, awards, or fake client names.',
      ].join(' '),
      input,
      generation_config: {
        thinking_level: 'high',
      },
      store: false,
    });

    const output = interaction.output_text?.trim();
    if (!output) {
      res.status(502).json({ error: 'No strategy brief was returned. Please try again.' });
      return;
    }

    const thinkingSummary = extractThoughtSummary(interaction.steps);
    res.json({
      output,
      thinkingSummary,
      modelLabel: 'Gemini Helium (High Thinking)',
    });
  } catch (err) {
    handleGeminiError(err, res);
  }
});

app.post('/api/studio/refine', async (req, res) => {
  const input = validateTextField(req.body?.input, 12, 3000);
  const mode = req.body?.mode === 'captions' ? 'captions' : 'refine';
  const tone =
    typeof req.body?.tone === 'string' ? req.body.tone.trim().slice(0, 80) : 'Thoughtful & restrained';

  if (!input) {
    res.status(400).json({
      error: 'Please enter between 12 and 3,000 characters to review or adapt.',
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Studio Desk is waiting for a configured GEMINI_API_KEY on the server. Add one in Settings > Secrets, or reach out directly via Contact.',
    });
    return;
  }

  try {
    if (mode === 'captions') {
      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        system_instruction: [
          'You are a concise copywriter at EVE Creative Studio.',
          `Write 5 distinct headline or caption options in a ${tone} tone.`,
          'Number them 1 through 5. Avoid hashtags, emojis, exclamation spam, and generic AI clichés.',
          'Keep every option crisp, grounded, and human.',
        ].join(' '),
        input,
        store: false,
      });

      const output = interaction.output_text?.trim();
      if (!output) {
        res.status(502).json({ error: 'No options were returned. Please try again.' });
        return;
      }

      res.json({
        output,
        modelLabel: 'Gemini 3.5 Flash-Lite (Fast)',
      });
      return;
    }

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: [
        'You are a discerning human editor at EVE Creative Studio reviewing a draft excerpt.',
        `Preserve the author’s meaning while aligning rhythm and phrasing toward a ${tone} tone.`,
        'Never use Markdown hashes (#), emojis, or cliché marketing phrases.',
        'Structure the response into: (1) Editorial Notes (3 brief specific observations on clarity, pacing, and voice) and (2) Revised Draft.',
      ].join(' '),
      input,
      store: false,
    });

    const output = interaction.output_text?.trim();
    if (!output) {
      res.status(502).json({ error: 'No editorial review was returned. Please try again.' });
      return;
    }

    res.json({
      output,
      modelLabel: 'Gemini Helium',
    });
  } catch (err) {
    handleGeminiError(err, res);
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EVE Creative Studio server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
