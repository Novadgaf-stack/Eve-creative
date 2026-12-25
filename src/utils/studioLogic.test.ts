import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGeneralMailtoUrl,
  buildGeneralWhatsAppUrl,
  buildMailtoUrl,
  buildRoutePath,
  buildWhatsAppUrl,
  filterJournalEntries,
  filterPortfolioProjects,
  isValidEmail,
  parseRoute,
  validateInquiry,
  validateStudioInput,
} from './studioLogic';
import {
  JOURNAL_ENTRIES,
  PORTFOLIO_PROJECTS,
  STUDIO_BRAND,
  STUDIO_SERVICES,
} from '../data/content';

test('STUDIO_SERVICES contains all 8 required studio disciplines', () => {
  assert.equal(STUDIO_SERVICES.length, 8);
  const titles = STUDIO_SERVICES.map((s) => s.title);
  assert.deepEqual(titles, [
    'Copywriting',
    'Brand Storytelling',
    'Creative Writing',
    'Poetry & Fiction',
    'Branding & Brand Voice',
    'Content Creation',
    'Creative Production',
    'Event Concepts',
  ]);
});

test('filterPortfolioProjects returns strictly the 8 Self-Initiated Concept Projects', () => {
  assert.equal(filterPortfolioProjects(PORTFOLIO_PROJECTS, 'All').length, 8);
  assert.equal(
    filterPortfolioProjects(PORTFOLIO_PROJECTS, 'All', 'Original Work').length,
    0
  );
  assert.equal(
    filterPortfolioProjects(PORTFOLIO_PROJECTS, 'All', 'Self-Initiated Concept Project').length,
    8
  );

  const poetry = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Poetry & Fiction');
  assert.equal(poetry.length, 1);
  assert.deepEqual(
    poetry.map((p) => p.slug),
    ['a-little-more-than-goodbye']
  );

  const copywriting = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Copywriting');
  assert.equal(copywriting.length, 1);
  assert.equal(copywriting[0].title, 'Serein');

  const sunday = PORTFOLIO_PROJECTS.find((p) => p.slug === 'sunday-people');
  assert.ok(sunday);
  assert.equal(sunday.captions?.length, 3);

  const between = PORTFOLIO_PROJECTS.find((p) => p.slug === 'between-the-noise');
  assert.ok(between);
  assert.equal(between.creativeDirectionList?.length, 4);
  assert.equal(between.coreMessage, 'Sometimes finding yourself begins with learning to listen.');

  const artOfBecoming = PORTFOLIO_PROJECTS.find((p) => p.slug === 'the-art-of-becoming');
  assert.ok(artOfBecoming);
  assert.equal(artOfBecoming.experienceElements?.length, 5);
  assert.equal(artOfBecoming.tagline, 'Every version of you has a story.');

  const goodbye = PORTFOLIO_PROJECTS.find((p) => p.slug === 'a-little-more-than-goodbye');
  assert.ok(goodbye);
  assert.equal(goodbye.preserveLineBreaks, true);
  assert.ok(goodbye.sampleBody[0].includes('I still find pieces of you'));
});

test('JOURNAL_ENTRIES preserves all 4 original works verbatim without fabricated chapters', () => {
  assert.equal(filterJournalEntries(JOURNAL_ENTRIES, 'All').length, 4);
  assert.ok(JOURNAL_ENTRIES.every((entry) => entry.classification === 'Original Work'));

  const atheist = JOURNAL_ENTRIES.find((p) => p.slug === 'becoming-an-atheist');
  assert.ok(atheist);
  assert.equal(atheist.body.length, 10);
  assert.ok(atheist.body[2].includes('👌'));

  const closedDoors = JOURNAL_ENTRIES.find((p) => p.slug === 'behind-closed-doors');
  assert.ok(closedDoors);
  assert.equal(closedDoors.preserveLineBreaks, true);
  const lines = closedDoors.body[0].split('\n');
  assert.equal(lines.length, 16);
  assert.equal(lines[0], 'I love you in the quiet where no one can see');
  assert.equal(lines[15], 'some part of you stays in the way that I love');

  const prose = JOURNAL_ENTRIES.find((p) => p.slug === 'a-love-before-memory');
  assert.ok(prose);
  assert.ok(prose.body[0].startsWith('Though mine eyes have never beheld thee'));

  const mate = JOURNAL_ENTRIES.find((p) => p.slug === 'the-alphas-rejected-mate');
  assert.ok(mate);
  assert.equal(mate.isOngoingStory, true);
  assert.equal(mate.body.length, 2);
  assert.equal(mate.chapters?.length, 5);
  assert.deepEqual(
    mate.chapters?.map((c) => c.title),
    [
      'The Moon Ceremony',
      'The Pain of Rejection',
      'The Silver Eyes',
      'The Rogue Attack',
      "The Alpha's Regret",
    ]
  );
  assert.ok(mate.chapters?.every((c) => !c.body || c.body.length === 0));
});

test('filterJournalEntries filters Original Works by category cleanly', () => {
  const poetry = filterJournalEntries(JOURNAL_ENTRIES, 'Poetry');
  assert.equal(poetry.length, 1);
  assert.equal(poetry[0].title, 'Behind Closed Doors');
  const serialized = filterJournalEntries(JOURNAL_ENTRIES, 'Serialized Fiction');
  assert.equal(serialized.length, 1);
  assert.equal(serialized[0].chapters?.length, 5);
});

test('validateInquiry flags empty or invalid fields and passes valid submission', () => {
  const emptyErrors = validateInquiry({
    name: '',
    email: 'invalid-email',
    company: '',
    projectType: '',
    description: 'short',
    budget: '',
    timeline: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.projectType);
  assert.ok(emptyErrors.description);

  const validErrors = validateInquiry({
    name: 'Amaka Obi',
    email: 'amaka@example.com',
    company: 'Atelier North',
    projectType: 'Brand Storytelling',
    description: 'We need a thoughtful brand narrative and website copy for our upcoming launch.',
    budget: 'Prefer to discuss',
    timeline: '1 month',
  });
  assert.deepEqual(validErrors, {});
  assert.equal(isValidEmail('eveokanu@gmail.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
});

test('buildWhatsAppUrl and buildMailtoUrl encode real Nigerian international format and inquiry copy', () => {
  const form = {
    name: 'Tunde Adeyemi',
    email: 'tunde@example.com',
    company: 'Kola House',
    projectType: 'Copywriting',
    description: 'Looking for homepage messaging and launch email copy.',
    budget: 'Prefer to discuss',
    timeline: 'Within 2 weeks',
  };

  const waUrl = buildWhatsAppUrl(STUDIO_BRAND.whatsappInternational, form);
  assert.ok(waUrl.startsWith('https://wa.me/2347036929836?text='));
  assert.ok(waUrl.includes(encodeURIComponent('Copywriting')));
  assert.ok(waUrl.includes(encodeURIComponent('Kola House')));

  const mailUrl = buildMailtoUrl(STUDIO_BRAND.email, form);
  assert.ok(mailUrl.startsWith('mailto:eveokanu@gmail.com?subject='));
  assert.ok(mailUrl.includes(encodeURIComponent('Tunde Adeyemi')));

  assert.ok(buildGeneralWhatsAppUrl(STUDIO_BRAND.whatsappInternational).startsWith('https://wa.me/2347036929836'));
  assert.ok(buildGeneralMailtoUrl(STUDIO_BRAND.email).startsWith('mailto:eveokanu@gmail.com'));
});

test('parseRoute and buildRoutePath handle all studio routes cleanly', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/about/'), { page: 'about' });
  assert.deepEqual(parseRoute('/portfolio/serein'), {
    page: 'project-detail',
    slug: 'serein',
  });
  assert.deepEqual(parseRoute('/writing/becoming-an-atheist'), {
    page: 'writing-detail',
    slug: 'becoming-an-atheist',
  });
  assert.deepEqual(parseRoute('/journal/becoming-an-atheist'), {
    page: 'writing-detail',
    slug: 'becoming-an-atheist',
  });
  assert.deepEqual(parseRoute('/studio-desk'), { page: 'studio-desk' });
  assert.deepEqual(parseRoute('/unknown-path'), { page: 'home' });

  assert.equal(buildRoutePath('writing'), '/writing');
  assert.equal(buildRoutePath('writing-detail', 'behind-closed-doors'), '/writing/behind-closed-doors');
  assert.equal(buildRoutePath('project-detail', 'serein'), '/portfolio/serein');
  assert.equal(buildRoutePath('contact'), '/contact');
});

test('validateStudioInput enforces sensible bounds', () => {
  assert.ok(validateStudioInput(''));
  assert.ok(validateStudioInput('too short', 10, 100));
  assert.equal(validateStudioInput('A thoughtful brand narrative draft for a quiet ceramics studio.', 10, 200), null);
  assert.ok(validateStudioInput('a'.repeat(250), 10, 200));
});
