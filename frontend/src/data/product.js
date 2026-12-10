// Content of the askAcross product page (#askacross). Facts follow the askAcross product vision.

export const PRODUCT = {
  name: 'askAcross',
  tagline: 'Your Campus, One Question Away.',
  lede:
    'askAcross is the AI assistant for the Across eCampus. Ask in your own words and it searches courses, research and ' +
    'your own profile for you, answers in a few sentences and shows the results as cards you can click.',
};

export const STATS = [
  { n: 9, label: 'Universities In One Chat' },
  { n: 94, prefix: '~', label: 'Courses, Units And Credentials' },
  { n: 4, label: 'Assistants In One Button' },
  { n: 0, label: 'Names Sent To The AI' },
];

export const PAINS = [
  'Click through catalogues, filters and forms',
  'Search nine universities one by one',
  'Read course pages in a foreign language',
  'Fill in every form field by hand',
];

export const GAINS = [
  'Ask one question in your own words',
  'Get real eCampus results from all nine at once',
  'A short answer in plain English, with sources',
  'Fields filled for you. You only press the button',
];

// Selling points. `demo` drives the live chat preview.
export const FEATURES = [
  {
    id: 'courses', title: 'Course Finder', tool: 'Searching courses across 9 universities', promise: 'Find the right course in seconds, in your words.',
    text: 'Search courses, Active Learning Units and micro-credentials by topic, language, university and format, without a single filter menu.',
    demo: {
      q: 'Which courses about machine learning are there in English?',
      a: 'I found 3 courses about machine learning. Here they are:',
      cards: [
        { k: 'Micro-credential', t: 'Hands-on Machine Learning', m: 'UNG · English · Hybrid' },
        { k: 'Course', t: 'Reinforcement Learning: Basics and Practical Case Studies', m: 'BUT · English · Hybrid' },
        { k: 'Course', t: 'Medical Image Analysis', m: 'English' },
      ],
    },
  },
  {
    id: 'personal', title: 'Personal Assistant', tool: 'Checking your courses', promise: 'It knows your courses and your role.',
    text: 'Students and teachers get different, personal answers: "my courses", the courses you teach, and help for the page you are on.',
    demo: {
      q: 'What are my courses?',
      a: 'You are registered for 2 courses this semester:',
      cards: [
        { k: 'Course', t: 'Across Open Science Week', m: 'UPVD · English · Hybrid' },
        { k: 'Active Learning Unit', t: 'The history of the urban development of Bialystok in the 18th century', m: 'Registered' },
      ],
    },
  },
  {
    id: 'research', title: 'Research Discovery', tool: 'Searching the research graph', promise: 'Find experts across 9 universities, with privacy built in.',
    text: 'Search publications and researchers in the Across knowledge graph. Names stay on the server and never reach the language model.',
    demo: {
      q: 'Who works on climate research?',
      a: 'Here are recent publications and researchers on climate research:',
      cards: [
        { k: 'Publication', t: 'Regional Climate Adaptation Strategies in European Border Regions', m: 'Article · 2023 · University of Udine' },
        { k: 'Researcher', t: 'Example Researcher A', m: 'University of Udine · 42 works' },
      ],
      note: 'Names are added to the cards on the server. The AI never saw them.',
    },
  },
  {
    id: 'forms', title: 'Form Co-Pilot', tool: 'Reading the registration form', promise: 'It fills in the form. You press the button.',
    text: 'On a course page, askAcross fills in and highlights the registration form. It never submits anything on its own.',
    demo: {
      q: 'Help me register, I want to attend online.',
      a: 'Done. I selected "Online" and highlighted the consent box.',
      cards: [],
      note: 'Please check the form, tick the consent and press Register.',
    },
  },
];

export const STEPS = [
  { t: 'Ask', d: 'Click the round "Ask Across" button on any eCampus page and type your question, the way you would ask a friend.' },
  { t: 'askAcross Searches', d: 'One AI agent picks the right tool: course search, research search, your profile or the form helper. Every answer comes from live eCampus data.' },
  { t: 'You Decide', d: 'You get a short answer and clickable cards. For forms, the fields are filled and highlighted, and you press the button yourself.' },
];

export const PRINCIPLES = [
  { t: 'Human In Control', d: 'askAcross never submits, registers or changes anything. You make every decision.' },
  { t: 'Only Real Data', d: 'Answers come only from eCampus data, with clickable sources. No invented courses.' },
  { t: 'Runs Inside WordPress', d: 'One plugin, no extra servers. It uses SAIA, the academic AI service of GWDG.' },
  { t: 'Fair Use', d: 'Rate limits protect the shared AI service, so it stays fast for everyone.' },
];

export const AUDIENCES = [
  { who: 'Students', q: '"Which online courses about machine learning are there in English?"', d: 'Find courses across nine universities, see your own courses and register faster.' },
  { who: 'Teachers And Staff', q: '"Who at the other universities works on climate research?"', d: 'See the courses you are responsible for and find research partners across Across.' },
  { who: 'Course Creators', q: '"Help me fill in the submission form for my workshop."', d: 'Get help with TTA, ALU and micro-credential submission forms (final version).' },
];

// How privacy by design works, step by step (research example)
export const PRIVACY_FLOW = [
  { k: 'You Ask', v: '"Who works on climate research?"' },
  { k: 'Our Server Finds', v: 'Example Researcher A', sub: 'University of Udine · 42 works' },
  { k: 'The AI Only Sees', v: 'Researcher 1', sub: 'University of Udine · 42 works', masked: true },
  { k: 'You Get', v: 'Example Researcher A', sub: 'Card with name, added back on our server' },
];
