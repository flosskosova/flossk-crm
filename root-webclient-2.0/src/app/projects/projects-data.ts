export type ProjectStatus = 'upcoming' | 'in-progress' | 'completed';
export type TaskStatus = 'planning' | 'in-progress' | 'done';

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
  /** Initials of the member working on it, or null while nobody has taken it. */
  assignee: string | null;
  points: number;
  help: boolean;
  description: string;
}

export interface Project {
  /** Used in the board's URL, /projects/:id. */
  id: string;
  pillar: string;
  name: string;
  summary: string;
  lead: string;
  members: string[];
  status: ProjectStatus;
  wiki: string;
  chat: string;
  tasks: Task[];
}

/** The demo always runs as Valmir Mustafa. */
export const ME = 'VM';

export const PEOPLE: Record<string, string> = {
  VM: 'Valmir Mustafa',
  AK: 'Arta K.',
  ES: 'Endrit S.',
  DM: 'Drita M.',
  BH: 'Blerim H.',
  LB: 'Lirie B.',
  GT: 'Genc T.',
  MD: 'Mira D.',
};

let nextTaskId = 1;

export function task(
  title: string,
  status: TaskStatus,
  assignee: string | null,
  points: number,
  help = false,
  description = '',
): Task {
  return { id: nextTaskId++, title, status, assignee, points, help, description };
}

export function seedProjects(): Project[] {
  return [
    {
      id: 'sfk-2027',
      pillar: 'Community',
      name: 'SFK 2027',
      summary: 'Software Freedom Kosova, planned for June 2027.',
      lead: 'VM',
      members: ['VM', 'DM', 'LB'],
      status: 'upcoming',
      wiki: 'SFK 2027',
      chat: 'sfk-2027',
      tasks: [
        task('Draft the call for speakers', 'in-progress', 'VM', 2),
        task('Sponsor outreach list', 'planning', null, 2, true),
        task('Set up volunteer types and shifts', 'planning', 'VM', 2),
        task('Venue options', 'planning', null, 2, true),
        task('Visual identity', 'in-progress', 'DM', 3),
      ],
    },
    {
      id: 'bsides-prishtina',
      pillar: 'Advocacy',
      name: 'BSides Prishtina',
      summary: 'Security community conference in May.',
      lead: 'ES',
      members: ['ES'],
      status: 'upcoming',
      wiki: 'Main Page',
      chat: 'town-square',
      tasks: [
        task('Save-the-date post', 'planning', null, 1, true),
        task('CTF challenge set', 'in-progress', 'ES', 3),
      ],
    },
    {
      id: 'root-flossk-org',
      pillar: 'Community',
      name: 'root.flossk.org',
      summary: 'One account and one home for every FLOSSK system.',
      lead: 'VM',
      members: ['VM', 'BH', 'ES'],
      status: 'in-progress',
      wiki: 'Root.flossk.org',
      chat: 'root-platform',
      tasks: [
        task('Rename roles to the Statute’s tiers', 'done', 'BH', 2),
        task(
          'Root as identity provider',
          'in-progress',
          'BH',
          5,
          false,
          'OpenID Connect inside the API, so the wiki and other apps can sign in through root.',
        ),
        task(
          'Wiki single sign-on',
          'planning',
          null,
          3,
          true,
          'Connect wiki.flossk.org to root. Existing wiki accounts are linked by email.',
        ),
        task(
          'Create hub accounts from root',
          'planning',
          'ES',
          3,
          false,
          'Mattermost Team Edition has no single sign-on, so root creates and deactivates the accounts.',
        ),
        task(
          'Public Hackerspace status',
          'planning',
          null,
          2,
          true,
          'Show open or closed on the front page from door taps.',
        ),
        task(
          'Present the platform to contributors',
          'in-progress',
          'VM',
          2,
          false,
          'Walk the team through the deck and this demo.',
        ),
        task('Agree contribution weights with the Board', 'planning', 'VM', 2),
        task('Remove template demo widgets', 'done', 'BH', 1),
      ],
    },
    {
      id: 'kompjutera-per-krejt',
      pillar: 'Education and skills',
      name: 'Kompjutera për Krejt',
      summary: 'Bridging the digital gap.',
      lead: 'DM',
      members: ['DM', 'ES'],
      status: 'in-progress',
      wiki: 'Kompjutera për Krejt',
      chat: 'town-square',
      tasks: [
        task('List of donated laptops', 'in-progress', 'DM', 2),
        task('Install guide for refurbished laptops', 'planning', null, 2, true),
        task('Partner school contacts', 'done', 'ES', 1),
      ],
    },
    {
      id: 'openstreetmap-mapathons',
      pillar: 'Education and skills',
      name: 'OpenStreetMap mapathons',
      summary: 'Mapping Kosovo with the OSM Kosovo group.',
      lead: 'AK',
      members: ['AK', 'LB'],
      status: 'in-progress',
      wiki: 'OpenStreetMap Kosovo',
      chat: 'town-square',
      tasks: [
        task('Pick the next mapping area', 'done', 'AK', 1),
        task('Mapathon how-to on the wiki', 'planning', null, 2, true),
        task('Invite university groups', 'planning', 'LB', 2),
      ],
    },
    {
      id: 'foss-young-makers-lab',
      pillar: 'Education and skills',
      name: 'FOSS Young Makers Lab',
      summary: 'Arduino for children at the Hackerspace.',
      lead: 'AK',
      members: ['AK', 'DM'],
      status: 'in-progress',
      wiki: 'Prishtina Hackerspace',
      chat: 'town-square',
      tasks: [
        task('Dates for the next group', 'planning', null, 1, true),
        task('Kit inventory', 'done', 'AK', 1),
      ],
    },
    {
      id: 'sfk-2026',
      pillar: 'Community',
      name: 'SFK 2026',
      summary: 'Software Freedom Kosova, held in October 2026.',
      lead: 'VM',
      members: ['VM', 'DM', 'LB'],
      status: 'completed',
      wiki: 'Main Page',
      chat: 'town-square',
      tasks: [
        task('Book the venue', 'done', 'DM', 2),
        task('Speaker schedule', 'done', 'VM', 3),
        task('Volunteer shifts', 'done', 'LB', 2),
        task('Sponsor packages', 'done', 'VM', 2),
        task('Live stream and recordings', 'done', 'DM', 3),
        task('Post-event report', 'done', 'VM', 2),
      ],
    },
  ];
}
