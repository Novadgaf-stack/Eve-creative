import type {
  JournalCategory,
  JournalEntry,
  PortfolioCategory,
  PortfolioProject,
  ServiceItem,
  WorkClassification,
} from '../types/studio';

export const STUDIO_BRAND = {
  name: 'EVE Creative Studio',
  shortMark: 'EVE',
  tagline: 'Every idea deserves a story.',
  email: 'eveokanu@gmail.com',
  whatsappDisplay: '07036929836',
  whatsappInternational: '2347036929836',
  experienceSummary: 'Approximately 2.5 years of writing experience.',
};

export const STUDIO_IMAGES = {
  heroStillLife: '/src/assets/images/eve_hero_still_life_1798109127151.jpg',
  studioMaterials: '/src/assets/images/eve_studio_materials_1798109129156.jpg',
  poetryPages: '/src/assets/images/eve_poetry_pages_1798109127873.jpg',
  brandObjects: '/src/assets/images/eve_brand_objects_1798109127003.jpg',
  eventTable: '/src/assets/images/eve_event_table_1798109128859.jpg',
  conceptSerein: '/src/assets/images/eve_concept_serein_1798112359309.jpg',
  conceptAurel: '/src/assets/images/eve_concept_aurel_1798112360605.jpg',
  conceptMorrow: '/src/assets/images/eve_concept_morrow_1798112359832.jpg',
  conceptSunday: '/src/assets/images/eve_concept_sunday_1798112360133.jpg',
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Copywriting',
  'Brand Storytelling',
  'Creative Writing',
  'Poetry & Fiction',
  'Branding',
  'Content Creation',
  'Creative Production',
  'Event Projects',
];

export const WORK_CLASSIFICATIONS: WorkClassification[] = [
  'All',
  'Original Work',
  'Self-Initiated Concept Project',
];

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'All',
  'Article',
  'Poetry',
  'Romantic Prose',
  'Serialized Fiction',
];

export const PROJECT_TYPES: string[] = [
  'Copywriting',
  'Brand Storytelling',
  'Creative Writing',
  'Poetry & Fiction',
  'Branding & Brand Voice',
  'Content Creation',
  'Creative Production',
  'Event Concepts',
  'General collaboration / role inquiry',
];

export const BUDGET_RANGES: string[] = [
  'Prefer to discuss',
  'Under ₦150,000',
  '₦150,000 – ₦400,000',
  '₦400,000 – ₦850,000',
  '₦850,000+',
  'International / USD or GBP budget',
];

export const TIMELINE_OPTIONS: string[] = [
  'Flexible',
  'Within 2 weeks',
  '1 month',
  '1–3 months',
  'Ongoing retainer / role',
];

export const STUDIO_SERVICES: ServiceItem[] = [
  {
    id: 'copywriting',
    index: '01',
    title: 'Copywriting',
    discipline: 'Purposeful Brand & Campaign Copy',
    summary: 'Purposeful written communication for brands, products and campaigns.',
    focus: 'Clear websites, launch narratives, product descriptions, and persuasive headlines built with restraint.',
    inquiryType: 'Copywriting',
  },
  {
    id: 'brand-storytelling',
    index: '02',
    title: 'Brand Storytelling',
    discipline: 'Narrative Identity & Values',
    summary: "Developing meaningful narratives that communicate a brand's identity and values.",
    focus: 'Origin stories, manifestos, and brand framing that help audiences feel what a business stands for.',
    inquiryType: 'Brand Storytelling',
  },
  {
    id: 'creative-writing',
    index: '03',
    title: 'Creative Writing',
    discipline: 'Essays, Prose & Imaginative Work',
    summary: 'Original prose, literary writing and imaginative storytelling.',
    focus: 'Reflective essays, intimate narrative pieces, and expressive prose shaped around human observation.',
    inquiryType: 'Creative Writing',
  },
  {
    id: 'poetry-fiction',
    index: '04',
    title: 'Poetry & Fiction',
    discipline: 'Verse & Narrative Worlds',
    summary: 'Expressive poetry, short fiction and narrative writing.',
    focus: 'Emotionally resonant verse, serialized stories, and character-driven fiction with careful rhythm.',
    inquiryType: 'Poetry & Fiction',
  },
  {
    id: 'branding-brand-voice',
    index: '05',
    title: 'Branding & Brand Voice',
    discipline: 'Language, Personality & Messaging',
    summary: 'Developing the language, personality and messaging behind a brand.',
    focus: 'Tone-of-voice systems, positioning statements, naming directions, and cohesive tagline framing.',
    inquiryType: 'Branding & Brand Voice',
  },
  {
    id: 'content-creation',
    index: '06',
    title: 'Content Creation',
    discipline: 'Social Storytelling & Concepts',
    summary: 'Social media copy, captions and content concepts.',
    focus: 'Consistent editorial pillars, caption series, and narrative-first digital content that earns attention.',
    inquiryType: 'Content Creation',
  },
  {
    id: 'creative-production',
    index: '07',
    title: 'Creative Production',
    discipline: 'Treatments & Storytelling Direction',
    summary: 'Developing creative concepts, treatments and storytelling direction.',
    focus: 'Short film premises, spoken voiceover scripts, visual mood cues, and cohesive story arcs.',
    inquiryType: 'Creative Production',
  },
  {
    id: 'event-concepts',
    index: '08',
    title: 'Event Concepts',
    discipline: 'Themes & Experience Planning',
    summary: 'Creative event themes, storytelling and experience planning.',
    focus: 'Intentional gathering premises, guest-journey touchpoints, atmosphere cues, and written collateral.',
    inquiryType: 'Event Concepts',
  },
];

/**
 * THE WRITING — Dedicated collection of 4 Original Works by EVE.
 * Stored verbatim without summaries, rewrites, or invented prose.
 */
export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: 'becoming-an-atheist',
    issue: 'Original Work · 01',
    title: 'Becoming an Atheist: A Journey of Questioning and Self-Discovery',
    subtitleLabel: 'Article Writing / Opinion & Reflective Writing',
    category: 'Article',
    classification: 'Original Work',
    dateLabel: 'Original Work',
    readTime: 'Reflective Essay',
    summary:
      'An original reflective article examining childhood belief, questioning, morality beyond religion, and the freedom to think critically.',
    image: STUDIO_IMAGES.studioMaterials,
    imageAlt: 'Archival ivory and taupe paper swatches with dark glass inkwell on travertine stone',
    body: [
      'Becoming an atheist is not necessarily about hating God, disrespecting religion or wanting to live without morals. For some people, it is simply the result of questioning beliefs they were raised to accept without necessarily understanding why they believed them in the first place.',
      'For many of us, religion is introduced from childhood. We are taught who God is, what He expects from us, what happens when we disobey Him and how we should understand the world. But at some point, questions begin to emerge.',
      'Why does suffering exist if God is all-loving and all-powerful? Why do innocent people experience unimaginable hardship? Why are there people in our lives that can 👌 thousands of religions, each claiming to possess the truth? And if faith is supposed to be universal, why does one’s geographical location often determine the religion one grows up practising?',
      'For some, these questions lead to stronger faith. For others, they lead to uncertainty, scepticism and eventually atheism.',
      'Atheism, fundamentally, is the absence of belief in the existence of God or gods. It does not automatically mean someone believes life has no meaning, that morality does not exist or that religious people are unintelligent.',
      'One of the biggest misconceptions about atheism is that without religion, people cannot distinguish right from wrong. However, morality can also be understood through empathy, reason, human experiences, social responsibility and the consequences of our actions.',
      'Becoming an atheist can be a gradual process. It can involve questioning religious teachings, examining historical claims, exploring scientific explanations and learning to accept uncertainty.',
      'Ultimately, I believe that people should have the freedom to question what they believe without being threatened, shamed or labelled as immoral. Faith should be a personal choice, not something sustained by fear.',
      'Whether someone chooses religion, atheism or remains uncertain, the ability to think critically and arrive at personal conclusions should be respected.',
      'Perhaps the real question isn’t why some people stop believing in God, but whether we have created a society where people feel safe enough to question their beliefs in the first place.',
    ],
  },
  {
    slug: 'behind-closed-doors',
    issue: 'Original Work · 02',
    title: 'Behind Closed Doors',
    subtitleLabel: 'Poetry / Creative Writing',
    category: 'Poetry',
    classification: 'Original Work',
    dateLabel: 'Original Work',
    readTime: '16-line Poem',
    summary:
      'An intimate poem exploring quiet devotion, restraint, and unspoken truth.',
    image: STUDIO_IMAGES.poetryPages,
    imageAlt: 'Softly curved cotton paper pages illuminated by warm window sunlight',
    preserveLineBreaks: true,
    body: [
      `I love you in the quiet where no one can see
where my words stay folded, just inside of me.
In the spaces between what I say and I feel
there’s a truth I don’t show, but it’s always real.
You walk in a story I’m not meant to read
yet somehow you’re still everything I need.
I smile like it’s nothing, I play it along
but my heart knows exactly where it’s been wrong.
You belong to another, I won’t rewrite fate
I won’t break a promise, I won’t try to take.
But if it were my choice, if the world let me choose
I’d love you completely, with nothing to lose.
Not in a way that demands or tries to control,
but in a way that understands your whole soul.
And even though silence is all I can give,
some part of you stays in the way that I love`,
    ],
  },
  {
    slug: 'a-love-before-memory',
    issue: 'Original Work · 03',
    title: 'A Love Before Memory',
    subtitleLabel: 'Creative Writing / Romantic Prose · Suggested Title',
    category: 'Romantic Prose',
    classification: 'Original Work',
    dateLabel: 'Original Work',
    readTime: 'Lyrical Prose',
    summary:
      'A short lyrical prose passage exploring recognition, longing, and a love imagined beyond time.',
    body: [
      'Though mine eyes have never beheld thee, there lingers within me a curious knowing as though my soul encountered thine long before this life was ours to remember. I know not thy touch, nor the sound of thy breath beside me, yet somehow, I find myself drawn to thee as the moon is drawn unto the tide. Perhaps we have loved before, in some forgotten place where time could not follow.',
    ],
  },
  {
    slug: 'the-alphas-rejected-mate',
    issue: 'Original Work · 04',
    title: "The Alpha's Rejected Mate",
    subtitleLabel: 'Fiction / Paranormal Romance / Werewolf Fantasy',
    category: 'Serialized Fiction',
    classification: 'Original Work',
    dateLabel: 'Original Work · Ongoing Story',
    readTime: 'Ongoing · 5 Chapters Outlined',
    summary:
      "A supernatural romance exploring rejection, identity, hidden power and the emotional cost of belonging. Maya's life changes when the mate bond she has always imagined becomes a public rejection by Alpha Ethan. But the rejection is only the beginning. Strange dreams, an unusual silver power and an encounter with danger begin to reveal that Maya may be far more than anyone expected.",
    image: STUDIO_IMAGES.poetryPages,
    imageAlt: 'Warm ivory manuscript pages resting softly in muted daylight',
    isOngoingStory: true,
    body: [
      'A supernatural romance exploring rejection, identity, hidden power and the emotional cost of belonging.',
      "Maya's life changes when the mate bond she has always imagined becomes a public rejection by Alpha Ethan. But the rejection is only the beginning. Strange dreams, an unusual silver power and an encounter with danger begin to reveal that Maya may be far more than anyone expected.",
    ],
    chapters: [
      {
        number: 1,
        title: 'The Moon Ceremony',
        summary: "Maya's destined mate is Alpha Ethan, who publicly rejects her.",
      },
      {
        number: 2,
        title: 'The Pain of Rejection',
        summary: 'She returns home, her mother comforts her, and pack members begin whispering.',
      },
      {
        number: 3,
        title: 'The Silver Eyes',
        summary: 'Dreams, a silver wolf and hints of hidden powers begin to emerge.',
      },
      {
        number: 4,
        title: 'The Rogue Attack',
        summary: 'Maya saves a boy using silver energy.',
      },
      {
        number: 5,
        title: "The Alpha's Regret",
        summary: 'Ethan apologises, but Maya refuses his apology.',
      },
    ],
  },
];

/**
 * SELECTED CONCEPTS — Dedicated collection of 8 Self-Initiated Concept Projects.
 * Strictly separated from The Writing (Original Works).
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'serein',
    index: '01',
    title: 'Serein',
    subtitleLabel: 'Self-Initiated Concept Project · Copywriting',
    category: 'Copywriting',
    classification: 'Self-Initiated Concept Project',
    status: 'SELF-INITIATED CONCEPT PROJECT',
    format: 'Campaign Copywriting Concept',
    summary:
      'A self-care brand built around finding peace in the middle of everyday chaos.',
    excerpt:
      'You deserve a moment that belongs only to you.',
    tagline: 'You deserve a moment that belongs only to you.',
    image: STUDIO_IMAGES.conceptSerein,
    imageAlt:
      'Matte cream corked ceramic apothecary bottle beside folded waffle linen cloths and dried chamomile on travertine stone in morning light',
    context:
      'Self-initiated copywriting concept created to demonstrate brand communication and emotionally resonant campaign writing.',
    objective:
      'Develop emotionally resonant copy that positions self-care as a personal necessity rather than a luxury.',
    creativeDirection:
      'Warm cream backgrounds, intimate product photography, soft natural light and elegant editorial typography.',
    sampleTitle: 'Full Sample Copy',
    sampleBody: [
      'There is always something asking for your attention. Another message, another responsibility, another reason to put yourself last.',
      'But you deserve moments that do not require an explanation.',
      'A little quiet. A slower morning. A chance to breathe without feeling guilty about it.',
      'Serein is a reminder that caring for yourself is not something you have to earn.',
    ],
    deliverables: [
      { label: 'Campaign Headline', detail: 'You deserve a moment that belongs only to you.' },
      { label: 'Creative Objective', detail: 'Position self-care as a personal necessity rather than a luxury.' },
      { label: 'Art Direction', detail: 'Warm cream backgrounds, intimate product photography, soft natural light.' },
    ],
  },
  {
    slug: 'aurel-house',
    index: '02',
    title: 'AUREL House',
    subtitleLabel: 'Self-Initiated Concept Project · Brand Storytelling',
    category: 'Brand Storytelling',
    classification: 'Self-Initiated Concept Project',
    status: 'SELF-INITIATED CONCEPT PROJECT',
    format: 'Boutique Hospitality Narrative Concept',
    summary:
      'A boutique hospitality brand centred around the feeling of finding somewhere you can finally exhale.',
    excerpt:
      'A place to feel elsewhere.',
    tagline: 'A place to feel elsewhere.',
    image: STUDIO_IMAGES.conceptAurel,
    imageAlt:
      'Sunlit arched doorway framed by sheer cream linen drapery, dark sculptural timber bench, and travertine side table with ceramic teacup against limewash plaster',
    context:
      'Self-initiated brand storytelling concept created to demonstrate hospitality narrative and understated luxury tone.',
    creativeDirection:
      'Boutique hospitality editorial photography, warm browns, ivory, natural materials and understated luxury.',
    sampleTitle: 'Full Brand Story',
    sampleBody: [
      'Some places are remembered for what they offer. Others stay with you because of how they made you feel.',
      'At AUREL House, we believe the beauty of a stay lives in the little things: the quiet of an early morning, a room that feels like your own, thoughtful details that make an unfamiliar place feel familiar.',
      'We created AUREL around a simple idea: comfort should never feel ordinary.',
      'Not every escape has to take you far away. Sometimes, it simply has to bring you back to yourself.',
    ],
    deliverables: [
      { label: 'Brand Tagline', detail: 'A place to feel elsewhere.' },
      { label: 'Story Focus', detail: 'Atmosphere, quiet mornings, and comfort that never feels ordinary.' },
      { label: 'Art Direction', detail: 'Warm browns, ivory, natural materials and understated luxury.' },
    ],
  },
  {
    slug: 'the-things-we-never-said',
    index: '03',
    title: 'The Things We Never Said',
    subtitleLabel: 'Self-Initiated Concept Project · Creative Writing',
    category: 'Creative Writing',
    classification: 'Self-Initiated Concept Project',
    status: 'SELF-INITIATED CONCEPT PROJECT',
    format: 'Reflective Literary Piece',
    summary:
      'A reflective literary piece about unspoken feelings, memory and the conversations people carry long after they end.',
    excerpt:
      'Sometimes I wonder whether silence is its own kind of confession.',
    image: STUDIO_IMAGES.studioMaterials,
    imageAlt:
      'Tactile paper swatches, dark glass inkwell, and quiet archival stationery on warm stone',
    context:
      'Self-initiated creative writing concept exploring introspection, restraint, and emotional honesty.',
    objective:
      'Intimate, introspective storytelling that invites readers to recognise parts of their own experiences.',
    sampleTitle: 'Full Sample',
    sampleBody: [
      'There are things I have rehearsed saying to you in the quietest parts of my mind.',
      'Things that probably would have changed nothing, yet somehow still feel important enough to remember.',
      'Sometimes I wonder whether silence is its own kind of confession. Whether the words we swallow stay somewhere inside us, waiting for a moment that may never come.',
      'I have learned that not every feeling finds its way into a conversation. Some simply become memories we never quite know what to do with.',
    ],
    deliverables: [
      { label: 'Creative Intention', detail: 'Intimate, introspective storytelling inviting personal recognition.' },
      { label: 'Form', detail: 'Reflective literary prose.' },
    ],
  },
  {
    slug: 'a-little-more-than-goodbye',
    index: '04',
    title: 'A Little More Than Goodbye',
    subtitleLabel: 'Self-Initiated Concept Project · Poetry & Fiction',
    category: 'Poetry & Fiction',
    classification: 'Self-Initiated Concept Project',
    status: 'SELF-INITIATED CONCEPT PROJECT',
    format: 'Poetry Collection Concept',
    sampleTitle: 'Somewhere Between Us',
    summary:
      'A collection of poetry and short prose exploring love, longing, separation and the things people leave behind.',
    excerpt:
      'I still find pieces of you\nin places you have never been.',
    image: STUDIO_IMAGES.poetryPages,
    imageAlt:
      'Softly curved handmade cotton pages catching diffused sunlight',
    context:
      'Self-initiated poetry concept featuring the original concept poem “Somewhere Between Us”.',
    objective:
      'Emotion-led writing, understated imagery and a conversational intimacy.',
    preserveLineBreaks: true,
    sampleBody: [
      `I still find pieces of you
in places you have never been.

In songs I did not choose,
in streets I have never walked,
in quiet moments
that should have belonged to me.

Perhaps forgetting is not
the same as letting go.

Perhaps some people leave
and still remain,
not in our lives,
but in the little ways
we learn to remember them.`,
    ],
    deliverables: [
      { label: 'Featured Poem', detail: 'Somewhere Between Us.' },
      { label: 'Creative Intention', detail: 'Emotion-led writing, understated imagery and conversational intimacy.' },
    ],
  },
  {
    slug: 'morrow',
    index: '05',
    title: 'MORROW',
    subtitleLabel: 'Self-Initiated Concept Project · Branding & Brand Voice',
    category: 'Branding',
    classification: 'Self-Initiated Concept Project',
    status: 'SELF-INITIATED CONCEPT PROJECT',
    format: 'Brand Philosophy & Voice Concept',
    summary:
      'A contemporary fashion label built around individuality, simplicity and personal expression.',
    excerpt:
      'Wear what feels like you.',
    tagline: 'Wear what feels like you.',
    image: STUDIO_IMAGES.conceptMorrow,
    imageAlt:
      'Draped tactile textiles in deep espresso knit, raw cream linen, and muted taupe cotton on a travertine plinth',
    context:
      'Self-initiated branding and brand voice concept developed for a contemporary fashion label.',
    objective:
      'Brand voice: Confident, thoughtful, understated and modern.',
    creativeDirection:
      'Minimal fashion editorial, tactile fabric photography, deep espresso, warm beige and restrained typography.',
    sampleTitle: 'Full Brand Philosophy',
    sampleBody: [
      'Style is not always about being noticed.',
      'Sometimes, it is about finally recognising yourself in what you wear.',
      'MORROW was imagined for people who do not need clothing to speak louder than they do. Pieces that feel considered, personal and effortless.',
      'Because the most meaningful kind of style is the kind that feels like you.',
    ],
    deliverables: [
      { label: 'Tagline', detail: 'Wear what feels like you.' },
      { label: 'Brand Voice', detail: 'Confident, thoughtful, understated and modern.' },
      { label: 'Art Direction', detail: 'Minimal fashion editorial, tactile fabric photography, deep espresso and warm beige.' },
    ],
  },
  {
    slug: 'sunday-people',
    index: '06',
    title: 'Sunday People',
    subtitleLabel: 'Self-Initiated Concept Project · Content Creation',
    category: 'Content Creation',
    classification: 'Self-Initiated Concept Project',
    status: 'SELF-INITIATED CONCEPT PROJECT',
    format: 'Lifestyle Social Content Campaign',
    summary:
      'A lifestyle content campaign celebrating slow living, small joys and everyday connection.',
    excerpt:
      'A slow morning is not a wasted morning.',
    image: STUDIO_IMAGES.conceptSunday,
    imageAlt:
      'Speckled stoneware cup of dark coffee, sourdough toast with butter, and rumpled ivory linen on weathered oak by a sunlit window',
    context:
      'Self-initiated content creation concept demonstrating cohesive social storytelling and emotional tone consistency.',
    objective:
      'Build an emotionally recognisable lifestyle identity through consistent social storytelling.',
    sampleBody: [],
    captions: [
      {
        number: 1,
        label: 'Social Caption 01',
        text: 'A slow morning is not a wasted morning.\n\nSometimes the most productive thing you can do is give yourself permission to enjoy where you are.',
      },
      {
        number: 2,
        label: 'Social Caption 02',
        text: 'Good conversations, familiar faces, food that tastes like home and moments you wish would last a little longer.\n\nMaybe happiness has always been hiding in the ordinary.',
      },
      {
        number: 3,
        label: 'Social Caption 03',
        text: 'A reminder that life does not have to be extraordinary every day to be beautiful.\n\nSome days, simply being here is enough.',
      },
    ],
    deliverables: [
      { label: 'Creative Intention', detail: 'Build an emotionally recognisable lifestyle identity through consistent social storytelling.' },
      { label: 'Campaign Assets', detail: '3 complete social storytelling captions.' },
    ],
  },
  {
    slug: 'between-the-noise',
    index: '07',
    title: 'Between the Noise',
    subtitleLabel: 'Self-Initiated Concept Project · Creative Production',
    category: 'Creative Production',
    classification: 'Self-Initiated Concept Project',
    status: 'SELF-INITIATED CONCEPT PROJECT',
    format: 'Short-Film Concept & Treatment',
    summary:
      'A short-film concept about a young woman navigating expectations, internal pressure and the search for her own identity.',
    excerpt:
      'Sometimes finding yourself begins with learning to listen.',
    image: STUDIO_IMAGES.brandObjects,
    imageAlt:
      'Matte cream ceramic vessel, ivory cardstock, dusty rose linen, and brass clip on dark stone in directional studio light',
    context:
      'Self-initiated creative production concept exploring short-film premise development and narrative direction.',
    sampleTitle: 'Full Film Premise',
    sampleBody: [
      'Everyone seems to have an idea of who she should become. Her family, her friends, the people who think they know what is best for her. But beneath all the expectations is a quieter voice she has spent years learning to ignore.',
      'The film follows her through ordinary moments: unfinished conversations, crowded rooms, silent journeys and the small decisions that slowly bring her closer to herself.',
    ],
    creativeDirectionList: [
      'Natural lighting and intimate framing.',
      'Dialogue that feels honest rather than overly dramatic.',
      'Sound design that contrasts external noise with internal silence.',
      'A restrained, reflective ending.',
    ],
    coreMessage: 'Sometimes finding yourself begins with learning to listen.',
    deliverables: [
      { label: 'Film Title', detail: 'Between the Noise.' },
      { label: 'Core Message', detail: 'Sometimes finding yourself begins with learning to listen.' },
    ],
  },
  {
    slug: 'the-art-of-becoming',
    index: '08',
    title: 'The Art of Becoming',
    subtitleLabel: 'Self-Initiated Concept Project · Event Concepts & Creative Planning',
    category: 'Event Projects',
    classification: 'Self-Initiated Concept Project',
    status: 'SELF-INITIATED CONCEPT PROJECT',
    format: 'Intimate Creative Gathering Concept',
    summary:
      'An intimate creative gathering centred on identity, self-expression, storytelling and personal growth.',
    excerpt:
      'Every version of you has a story.',
    tagline: 'Every version of you has a story.',
    image: STUDIO_IMAGES.eventTable,
    imageAlt:
      'Warm ivory linen table with a beeswax taper candle in aged brass and dried muted rose florals in evening light',
    context:
      'Self-initiated event concept showcasing creative theming, narrative cohesion, and experience planning.',
    sampleTitle: 'Full Event Concept',
    sampleBody: [
      'Becoming is rarely a straight line.',
      'It is made up of things we outgrow, people we meet, lessons we resist and versions of ourselves we never thought we would become.',
      'The Art of Becoming is imagined as a space for people to pause, reflect, create and connect through art, conversation and shared experiences.',
    ],
    experienceElements: [
      { number: '01', title: 'A guided creative-writing session.', detail: 'Facilitated prompts inviting honest reflection and personal expression.' },
      { number: '02', title: 'A poetry and spoken-word corner.', detail: 'An intimate space for reading, listening, and shared verse.' },
      { number: '03', title: 'A visual art and expression exhibition.', detail: 'Curated works exploring identity, transition, and self-discovery.' },
      { number: '04', title: 'An intimate storytelling conversation.', detail: 'Unscripted dialogue centered on becoming, doubt, and growth.' },
      { number: '05', title: 'A collaborative reflection wall.', detail: 'A living space where guests leave notes for future versions of themselves.' },
    ],
    deliverables: [
      { label: 'Event Tagline', detail: 'Every version of you has a story.' },
      { label: 'Experience Architecture', detail: '5 intentional gathering elements.' },
    ],
  },
];
