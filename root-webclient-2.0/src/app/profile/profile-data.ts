import { DEMO_ACCOUNT } from '../auth/auth';

// Sample data for the signed-in demo account, taken from root.flossk.org demo 2.0.html.

export type Source = 'Projects' | 'GitHub' | 'Wiki' | 'Meetings' | 'Volunteers' | 'Pub' | 'Logged';

export const SOURCES: readonly Source[] = [
  'Projects',
  'GitHub',
  'Wiki',
  'Meetings',
  'Volunteers',
  'Pub',
  'Logged',
];

export interface Contribution {
  readonly date: Date;
  readonly source: Source;
  readonly text: string;
  readonly points: number;
}

// The demo's "today": the last day on the dashboard graph and in the clock-in log.
export const TODAY = new Date(2026, 11, 13);

export const PROFILE = {
  initials: 'VM',
  name: 'Valmir Mustafa',
  handle: 'valmir.mustafa',
  tier: 3,
  tierLabel: 'Board · Admin',
  role: 'Board President',
  bio: 'Board President of FLOSSK. Leads root.flossk.org, one account and one home for every FLOSSK system, and the organising of SFK 2027.',
  skills: ['Events', 'Partnerships', 'Fundraising'],
  email: DEMO_ACCOUNT.email,
  phone: '+383 44 123 456',
  location: 'Prishtina, Kosovo',
  website: 'https://flossk.org',
  memberSince: new Date(2016, 2, 1),
} as const;

export const LINKED_ACCOUNTS = [
  { name: 'wiki.flossk.org', status: 'Signed in through root', linked: true },
  { name: 'hub.flossk.org', status: 'Created by root', linked: true },
  { name: 'GitHub', status: 'Not linked', linked: false },
] as const;

export const PROJECTS = [
  {
    id: 'root-flossk-org',
    name: 'root.flossk.org',
    pillar: 'Community',
    done: 2,
    total: 8,
    role: 'Lead',
  },
  { id: 'sfk-2027', name: 'SFK 2027', pillar: 'Community', done: 0, total: 5, role: 'Lead' },
] as const;

export const VISITS = [
  { date: new Date(2026, 11, 12), in: '18:20', out: '21:00' },
  { date: new Date(2026, 11, 8), in: '17:40', out: '20:15' },
] as const;

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(date.getDate() + days);
  return next;
}

const TEXT: Record<Exclude<Source, 'Logged'>, string> = {
  Meetings: 'Attended the Wednesday meeting',
  GitHub: 'Merged pull request in flossk-crm',
  Wiki: 'Edited a wiki page',
  Projects: 'Closed a task on a project board',
  Volunteers: 'Volunteer shift at SFK 2026',
  Pub: 'Wednesday pub crew',
};

const POINTS: Record<Exclude<Source, 'Logged'>, number> = {
  Meetings: 1,
  GitHub: 3,
  Wiki: 1,
  Projects: 2,
  Volunteers: 3,
  Pub: 2,
};

// The design's seeded generator, run for Valmir (seed 7). Day by day it gives the same
// 176 points as the dashboard graph over the 365 days ending on TODAY.
function buildLedger(): Contribution[] {
  let state = 7;
  const random = () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
  const betweenMeetings = ['Projects', 'Projects', 'Projects', 'Wiki', 'Wiki'] as const;
  const sfkStart = new Date(2026, 9, 1);
  const sfkEnd = new Date(2026, 9, 4);
  const ledger: Contribution[] = [];
  const add = (
    date: Date,
    source: Exclude<Source, 'Logged'>,
    text = TEXT[source],
    points = POINTS[source],
  ) => ledger.push({ date, source, text, points });

  for (let back = 364; back >= 2; back--) {
    const date = addDays(TODAY, -back);
    if (date >= sfkStart && date <= sfkEnd) {
      if (random() < 0.8) {
        add(date, 'Volunteers');
      }
      continue;
    }
    if (date.getDay() === 3) {
      if (random() < 0.62) {
        add(date, 'Meetings');
        if (random() < 0.2) {
          add(date, 'Pub');
        }
      }
      continue;
    }
    if (random() < 0.16) {
      add(date, betweenMeetings[Math.floor(random() * betweenMeetings.length)]);
    }
  }
  add(addDays(TODAY, -1), 'Projects', 'Closed task “Post-event report” in SFK 2026', 2);

  return ledger.sort((a, b) => b.date.getTime() - a.date.getTime());
}

// Newest first. Every entry is confirmed: Valmir has nothing waiting.
export const LEDGER: readonly Contribution[] = buildLedger();
