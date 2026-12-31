// src/content.ts: every word on the home page lives here.
// The race weekend demo uses invented three-letter driver codes on purpose:
// no real driver, team or race names on the marketing page (trade mark rules).

export const meta = {
  title: 'Pitwall Guru: call the grid, back your bets, win the weekend',
  description:
    'A free prediction league for race fans. Rank your top 10 before qualifying, stake points on bonus bets and beat your friends, race after race.',
  ogAlt: 'Pitwall Guru headset emblem with the pitwall.guru wordmark',
}

export const nav = {
  cta: 'Join the waitlist',
  ctaBeta: 'Get the app',
}

export const hero = {
  eyebrow: 'Coming to iOS & Android for the 2027 season',
  lines: ['Call the grid.', 'Back your bets.'],
  lastLead: 'Win the',
  lastWord: 'weekend.',
  sub: 'Rank your top 10 before qualifying, stake points on what happens in the race, and settle the argument with your friends every Sunday.',
  cta: 'Join the waitlist',
  ctaBeta: 'Download the app',
  web: 'Play on the web',
  readouts: ['Free · no ads · no real money', 'Picks lock when qualifying starts', 'One prediction, every league'],
  scrollCue: 'Scroll through a race weekend',
}

/** The pinned stage: one race weekend, four steps. */
export const weekend = {
  eyebrow: 'One race weekend',
  title: 'Your weekend, start to flag',
  steps: [
    {
      day: 'Thu',
      label: 'Call the grid',
      body: 'Drag ten drivers into the order you think they will finish. Change your mind as often as you like until qualifying.',
    },
    {
      day: 'Sat',
      label: 'Back your bets',
      body: 'Stake points on the fastest lap, a safety car, who drops out. When qualifying starts, everything locks.',
    },
    {
      day: 'Sun',
      label: 'Lights out',
      body: 'The race decides. Every pick scores on where the driver finishes: exact gets the most, close still counts.',
    },
    {
      day: 'Sun',
      label: 'Win the weekend',
      body: 'Points land in every league you play in, each with its own rules. Then the next race opens.',
    },
  ],
  board: {
    title: 'Your top 10',
    round: 'Round 6',
    open: 'Open',
    locked: 'Locked',
    live: 'Live',
    final: 'Final',
    finished: 'P',
    exact: 'Exact',
    total: 'Round total',
    rank: 'League rank',
    note: 'Example round with Classic rules. Driver codes are made up.',
  },
  // Picked order (index = predicted position - 1) and where each actually finished.
  picks: [
    { code: 'ALV', finish: 1 },
    { code: 'BEC', finish: 3 },
    { code: 'CRU', finish: 2 },
    { code: 'DOM', finish: 4 },
    { code: 'ELL', finish: 7 },
    { code: 'FAR', finish: 5 },
    { code: 'GIL', finish: 6 },
    { code: 'HAR', finish: 8 },
    { code: 'IVE', finish: 12 },
    { code: 'JUN', finish: 9 },
  ],
  // The order the list starts in before the visitor "drags" it into the pick.
  startOrder: ['DOM', 'ALV', 'GIL', 'BEC', 'JUN', 'CRU', 'HAR', 'ELL', 'FAR', 'IVE'],
  bets: [
    { label: 'Fastest lap', pick: 'ALV', stake: 5, result: 10 },
    { label: 'Safety car', pick: 'Yes', stake: 5, result: -5 },
    { label: 'Does not finish', pick: 'KOS', stake: 5, result: 10 },
  ],
  rankFrom: 5,
  rankTo: 2,
}

export const rules = {
  eyebrow: 'Leagues',
  title: 'One prediction. Every league scores it its own way.',
  sub: 'Play with friends, with the office, or against everyone in the global league. Each league picks a rule set when it starts, and its admin can fine-tune every rule later.',
  sets: [
    { name: 'Classic', body: 'Top 10. 10 pts for an exact pick, 7 for one place off. Bonus bets pay 2x.' },
    { name: 'Casual', body: 'Top 5, Grand Prix only, no bonus bets. 10 pts for an exact pick, 5 for one place off.' },
    { name: 'Expert', body: 'Top 10. Only exact (15 pts) or one-place-off (5 pts) picks score. Season picks 30 pts.' },
    { name: 'High stakes', body: 'Classic points, but bonus bets pay 3x the stake, up to 25 pts a bet.' },
  ],
}

export const features = {
  eyebrow: 'Built for race weekends',
  items: [
    { stat: '10', unit: 'places', title: 'Rank the top 10', body: 'Drag to reorder. Sprint weekends get their own prediction.' },
    { stat: '4', unit: 'bet types', title: 'Bonus bets', body: 'Fastest lap, safety car, how many safety cars, who does not finish. Points only, never money.' },
    { stat: '2 h', unit: 'reminder', title: 'Never miss a lock', body: 'A push reminder about two hours before qualifying if you have not picked yet.' },
  ],
}

export const waitlist = {
  title: 'Be on the grid for the first race',
  body: 'Pitwall Guru comes to iOS and Android before the 2027 season starts. Leave your email and you will hear once, when it is ready.',
  placeholder: 'you@example.com',
  label: 'Email address',
  submit: 'Join the waitlist',
  success: "You're on the list. We'll email you when the app is out.",
  error: 'That did not go through. Try again, or email support@pitwall.guru.',
  privacy: 'We only use your email to tell you about Pitwall Guru. No spam.',
  webLead: 'No need to wait for the app:',
  webLink: 'play in your browser now',
  betaTitle: 'The beta is open',
  betaBody: 'Download Pitwall Guru and make your first prediction.',
  appStore: 'Download on the App Store',
  playStore: 'Get it on Google Play',
}

export const footer = {
  tagline: 'Built by a fan, for fans.',
  links: [
    { href: '/support/', label: 'Support' },
    { href: '/privacy/', label: 'Privacy' },
    { href: 'https://moonwiselabs.com', label: 'A Moonwise Labs app' },
  ],
  disclaimer:
    'Pitwall Guru is unofficial and is not associated in any way with the Formula 1 companies. F1, FORMULA ONE, FORMULA 1, FIA FORMULA ONE WORLD CHAMPIONSHIP, GRAND PRIX and related marks are trade marks of Formula One Licensing B.V.',
  wordmark: 'PITWALL GURU',
}
