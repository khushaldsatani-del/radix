// Growth log entries (oldest first). `feat` renders the large award card.
export const GROWTH = [
  { date: '26 Oct 2026', title: 'Logo Workshop', text: 'A name and a logo to find. Everyone brought ideas to the table.' },
  { date: '29 Oct 2026', title: 'Brand Submitted', text: 'The root-and-√ logo is final and handed in with our name.' },
  { date: '31 Oct 2026', title: 'Who We Are', text: 'Vision, mission, values and culture written down together.' },
  { date: '3 Nov 2026', title: 'First Meeting In Person', text: 'Slides built, roles split, pitch rehearsed until it fit two minutes.' },
  {
    date: '4 Nov 2026', title: 'Pitch 1: 3rd Place', feat: true, rank: 3, medal: 'Pitch 1',
    text: 'Two minutes, one story. The audience voted us onto the podium at our very first pitch.',
    photo: '/images/pitch1-ranking.webp',
    photoAlt: 'Official ranking of the 1st pitch on 4 November 2026: 9Bow Tech first, BriseTech second, Radix third',
  },
  { date: '6 Nov 2026', title: 'Website Live, Topic Assigned', text: 'Our website went online and we got our topic: an AI assistant for the Across eCampus.' },
  {
    date: '26 Nov 2026', title: 'Pitch 2: 3rd Place Again', feat: true, rank: 3, medal: 'Pitch 2',
    text: 'Business idea, customers, strategy and product concept. The audience put us on the podium for the second time in a row.',
  },
  { date: '1 Dec 2026', title: 'askAcross Kick-off', text: 'Project structure, shared contracts and docs set up. The work split into four groups, one plugin.' },
  { date: '2 Dec 2026', title: 'Research Search', text: 'askAcross can find research publications, with privacy guardrails built in from day one.' },
  { date: '4 Dec 2026', title: 'Chat Route and Course Search', text: 'The chat got its route, tool registry and rate limit. Course search finds and ranks courses by keyword.' },
  { date: '5 Dec 2026', title: 'Course Filters', text: 'Filter by language, university, kind, format and level. Course summaries cleaned and cut neatly.' },
  { date: '7 Dec 2026', title: 'The AI Brain', text: 'A prompt, a SAIA client and an orchestrator that lets the AI call our tools.' },
  { date: '8 Dec 2026', title: 'Chat Window and Form Co-pilot', text: 'The chat window is in. askAcross can fill forms and knows your courses and the page you are on.' },
  { date: '9 Dec 2026', title: 'Smarter Search', text: 'Course results are ranked by matched words, and short terms like "AI" match exactly.' },
];

// Upcoming milestones: [ISO date, title, short description ('' = date only)]
export const MILESTONES = [
  ['2026-11-26', 'Pitch 2', 'Business idea, customer analysis, strategy and product concept.'],
  ['2026-12-15', 'Pitch 3 Rehearsal', 'Final checks and recording the backup demo video.'],
  ['2026-12-16', 'Pitch 3', 'Prototype: a live demo of askAcross.'],
  ['2027-02-04', 'Final Code Submission', 'The final version of the askAcross code.'],
];

export const NEWS = [
  { date: '4 November 2026', tag: 'Pitch', title: 'Pitch 1: Third Place For Radix', text: 'Two minutes on who we are, how we work and what we value earned us bronze in the audience vote. Next target: Pitch 2.' },
  { date: '6 November 2026', tag: 'Product', title: 'Our Topic: An AI Assistant For The Across eCampus', text: "We'll spend the semester building a chat assistant that helps students and teachers across nine European universities find what they need." },
  { date: '6 November 2026', tag: 'Website', title: 'Our Website Is Live', text: 'Our team, vision, values and way of working, all in one place, and updated as we build.' },
  { date: '26 November 2026', tag: 'Pitch', title: 'Pitch 2: Third Place Again', text: 'Our business idea, customer analysis, strategy and product concept earned us bronze in the audience vote for the second time.' },
  { date: '1 December 2026', tag: 'Product', title: 'askAcross Development Starts', text: 'Project structure, contracts and docs are in place. Four groups now build the askAcross plugin side by side.' },
  { date: '9 December 2026', tag: 'Product', title: 'askAcross Takes Shape', text: 'Course and research search, the AI brain, the chat window and the form co-pilot are all merged. Next stop: the live demo at Pitch 3.' },
];
