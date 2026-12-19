import { Component, computed, signal } from '@angular/core';
import {
  addDays,
  LEDGER,
  LINKED_ACCOUNTS,
  PROFILE,
  PROJECTS,
  Source,
  SOURCES,
  TODAY,
  VISITS,
} from './profile-data';

export interface GraphDay {
  readonly key: string;
  readonly date: Date;
  readonly points: number;
  readonly level: number;
  readonly title: string;
}

const levelOf = (points: number) =>
  points === 0 ? 0 : points <= 1 ? 1 : points <= 3 ? 2 : points <= 5 ? 3 : 4;

const minutesOf = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
})
export class Profile {
  protected readonly user = PROFILE;
  protected readonly accounts = LINKED_ACCOUNTS;
  protected readonly projects = PROJECTS;
  protected readonly visits = VISITS;
  protected readonly sources = SOURCES;
  protected readonly recent = LEDGER.slice(0, 9);

  protected readonly wikiGraph = signal(true);
  protected readonly showName = signal(false);

  protected readonly source = signal<'All' | Source>('All');
  // The clicked day, keyed by Date.toDateString().
  protected readonly selected = signal<string | null>(null);

  protected readonly counts = LEDGER.reduce<Partial<Record<Source, number>>>((counts, entry) => {
    counts[entry.source] = (counts[entry.source] ?? 0) + 1;
    return counts;
  }, {});

  protected readonly visitHours = (
    VISITS.reduce((sum, visit) => sum + minutesOf(visit.out) - minutesOf(visit.in), 0) / 60
  ).toFixed(1);

  private readonly matching = computed(() => {
    const source = this.source();
    return source === 'All' ? LEDGER : LEDGER.filter((entry) => entry.source === source);
  });

  // 53 week columns that start on a Sunday and end on TODAY, as on the dashboard.
  protected readonly days = computed<GraphDay[]>(() => {
    const totals = new Map<string, number>();
    for (const entry of this.matching()) {
      const key = entry.date.toDateString();
      totals.set(key, (totals.get(key) ?? 0) + entry.points);
    }
    const days: GraphDay[] = [];
    for (
      let date = addDays(TODAY, -(52 * 7 + TODAY.getDay()));
      date <= TODAY;
      date = addDays(date, 1)
    ) {
      const key = date.toDateString();
      const points = totals.get(key) ?? 0;
      const label = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
      days.push({
        key,
        date,
        points,
        level: levelOf(points),
        title: `${label}: ${points} ${points === 1 ? 'point' : 'points'}`,
      });
    }
    return days;
  });

  protected readonly total = computed(() => this.days().reduce((sum, day) => sum + day.points, 0));

  protected readonly selectedDay = computed(() => {
    const key = this.selected();
    const day = key && this.days().find((candidate) => candidate.key === key);
    if (!day) {
      return null;
    }
    return {
      date: day.date,
      entries: this.matching().filter((entry) => entry.date.toDateString() === key),
    };
  });

  protected setSource(value: string) {
    this.source.set(value as 'All' | Source);
  }

  protected pick(day: GraphDay) {
    this.selected.update((key) => (key === day.key ? null : day.key));
  }
}
