import { IconName } from './icons';

export interface AppLink {
  path: string;
  label: string;
  icon: IconName;
  subtitle: string;
  grant?: boolean;
  tile?: boolean;
}

export const APPS: readonly AppLink[] = [
  { path: '/dashboard', label: 'Home', icon: 'home', subtitle: '', tile: false },
  { path: '/projects', label: 'Projects', icon: 'projects', subtitle: 'Boards and open projects' },
  { path: '/events', label: 'Events', icon: 'events', subtitle: 'Calendar and RSVPs' },
  { path: '/wiki', label: 'Wiki', icon: 'wiki', subtitle: 'wiki.flossk.org' },
  { path: '/chat', label: 'Chat', icon: 'chat', subtitle: 'hub.flossk.org' },
  { path: '/volunteers', label: 'Volunteers', icon: 'volunteers', subtitle: 'Event shifts' },
  { path: '/pub', label: 'Pub', icon: 'pub', subtitle: 'Wednesday crew' },
  { path: '/members', label: 'Members', icon: 'members', subtitle: 'Directory and requests' },
  { path: '/elections', label: 'Elections', icon: 'elections', subtitle: 'Motions and votes' },
  { path: '/finance', label: 'Finance', icon: 'finance', subtitle: 'Granted to you', grant: true },
  { path: '/clock-in-log', label: 'Clock-in log', icon: 'clock', subtitle: 'Admin', grant: true },
  { path: '/admin', label: 'Admin', icon: 'admin', subtitle: 'Grants, weights, audit', grant: true },
];

export const APP_TILES = APPS.filter((app) => app.tile !== false);
