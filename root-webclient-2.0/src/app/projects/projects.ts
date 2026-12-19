import { Component, computed, inject, signal } from '@angular/core';
import { Board, BoardCard, BoardColumn, CardDragDropEvent } from 'ng-hub-ui-board';
import { ToastService } from '../ui/overlays';

type Status = 'upcoming' | 'in-progress' | 'completed';

interface Project {
  pillar: string;
  name: string;
  summary: string;
  done: number;
  total: number;
  help: number;
  people: string[];
  lead: string;
  joined: boolean;
  status: Status;
}

const isComplete = (project?: Project) => !!project && project.done === project.total;

const COLUMNS: Omit<BoardColumn<Project>, 'cards'>[] = [
  { title: 'Upcoming', description: 'Planned, not started yet', data: 'upcoming' },
  { title: 'In progress', description: 'Tasks under way', data: 'in-progress' },
  {
    title: 'Completed',
    description: 'Every task done',
    data: 'completed',
    // At runtime the board passes the dragged BoardCard here, not the card's data as the type suggests.
    predicate: (item) =>
      isComplete((item?.data as unknown as BoardCard<Project> | undefined)?.data),
  },
];

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.html',
})
export class Projects {
  private readonly toast = inject(ToastService);
  protected readonly pillar = signal('all');
  protected readonly helpOnly = signal(false);
  private readonly projects: Project[] = [
    {
      pillar: 'Community',
      name: 'SFK 2027',
      summary: 'Software Freedom Kosova, planned for June 2027.',
      done: 0,
      total: 5,
      help: 2,
      people: ['VM', 'DM', 'LB'],
      lead: 'Valmir Mustafa',
      joined: true,
      status: 'upcoming',
    },
    {
      pillar: 'Advocacy',
      name: 'BSides Prishtina',
      summary: 'Security community conference in May.',
      done: 0,
      total: 2,
      help: 1,
      people: ['ES'],
      lead: 'Endrit S.',
      joined: false,
      status: 'upcoming',
    },
    {
      pillar: 'Community',
      name: 'root.flossk.org',
      summary: 'One account and one home for every FLOSSK system.',
      done: 2,
      total: 8,
      help: 2,
      people: ['VM', 'BH', 'ES'],
      lead: 'Valmir Mustafa',
      joined: true,
      status: 'in-progress',
    },
    {
      pillar: 'Education and skills',
      name: 'Kompjutera për Krejt',
      summary: 'Bridging the digital gap.',
      done: 1,
      total: 3,
      help: 1,
      people: ['DM', 'ES'],
      lead: 'Drita M.',
      joined: false,
      status: 'in-progress',
    },
    {
      pillar: 'Education and skills',
      name: 'OpenStreetMap mapathons',
      summary: 'Mapping Kosovo with the OSM Kosovo group.',
      done: 1,
      total: 3,
      help: 1,
      people: ['AK', 'LB'],
      lead: 'Arta K.',
      joined: false,
      status: 'in-progress',
    },
    {
      pillar: 'Education and skills',
      name: 'FOSS Young Makers Lab',
      summary: 'Arduino for children at the Hackerspace.',
      done: 1,
      total: 2,
      help: 1,
      people: ['AK', 'DM'],
      lead: 'Arta K.',
      joined: false,
      status: 'in-progress',
    },
    {
      pillar: 'Community',
      name: 'SFK 2026',
      summary: 'Software Freedom Kosova, held in June 2026.',
      done: 6,
      total: 6,
      help: 0,
      people: ['VM', 'DM', 'LB'],
      lead: 'Valmir Mustafa',
      joined: true,
      status: 'completed',
    },
  ];
  // Built once so the board can track cards by identity. Moves reorder this list in place: the board has already
  // moved the card itself, and rebuilding the board would drop keyboard focus.
  private readonly cards: BoardCard<Project>[] = this.projects.map((project) => ({
    title: project.name,
    data: project,
    classlist: project.help ? ['help'] : [],
  }));
  protected readonly board = computed<Board<Project>>(() => {
    const visible = this.cards.filter(({ data: project }) => {
      const pillarOk = this.pillar() === 'all' || project!.pillar === this.pillar();
      const helpOk = !this.helpOnly() || project!.help > 0;
      return pillarOk && helpOk;
    });
    return {
      title: 'Open projects',
      columns: COLUMNS.map((column) => ({
        ...column,
        cards: visible.filter((card) => card.data!.status === column.data),
      })),
    };
  });

  protected moved({
    item,
    container,
    previousContainer,
    currentIndex,
  }: CardDragDropEvent<Project>) {
    const card = item.data;
    const project = card.data!;
    const next = container.data.cards[currentIndex + 1];
    this.cards.splice(this.cards.indexOf(card), 1);
    this.cards.splice(next ? this.cards.indexOf(next) : this.cards.length, 0, card);
    if (container.data !== previousContainer.data) {
      project.status = container.data.data;
      this.toast.show(`${project.name} moved to ${container.data.title}.`, 'ok');
    }
  }
}
