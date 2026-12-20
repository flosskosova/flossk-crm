import { Component, computed, inject, signal } from '@angular/core';
import { Board, BoardCard, BoardColumn, CardDragDropEvent } from 'ng-hub-ui-board';
import { ToastService } from '../ui/overlays';
import { Project } from './projects-data';
import { ProjectsStore } from './projects-store';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly store = inject(ProjectsStore);
  private readonly toast = inject(ToastService);
  protected readonly pillar = signal('all');
  protected readonly helpOnly = signal(false);
  private readonly columns: Omit<BoardColumn<Project>, 'cards'>[] = [
    { title: 'Upcoming', description: 'Planned, not started yet', data: 'upcoming' },
    { title: 'In progress', description: 'Tasks under way', data: 'in-progress' },
    {
      title: 'Completed',
      description: 'Every task done',
      data: 'completed',
      // At runtime the board passes the dragged BoardCard here, not the card's data as the type suggests.
      predicate: (item) => {
        const project = (item?.data as unknown as BoardCard<Project> | undefined)?.data;
        if (!project) {
          return false;
        }
        const { done, total } = this.store.stats(project);
        return done === total;
      },
    },
  ];
  // One card per project for the whole visit, so the board can track cards by identity and keep keyboard focus.
  private readonly cards = new Map<Project, BoardCard<Project>>();
  protected readonly board = computed<Board<Project>>(() => {
    const visible = this.store
      .all()
      .filter((project) => {
        const pillarOk = this.pillar() === 'all' || project.pillar === this.pillar();
        return pillarOk && (!this.helpOnly() || this.store.stats(project).help > 0);
      })
      .map((project) => this.card(project));
    return {
      title: 'Open projects',
      columns: this.columns.map((column) => ({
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
    const project = item.data.data!;
    const next = container.data.cards[currentIndex + 1]?.data ?? null;
    this.store.moveProject(project, container.data.data, next);
    if (container.data !== previousContainer.data) {
      this.toast.show(`${project.name} moved to ${container.data.title}.`, 'ok');
    }
  }

  protected join(project: Project) {
    this.store.join(project);
    this.toast.show(`Joined ${project.name}. You can now work on its board.`, 'ok');
  }

  private card(project: Project): BoardCard<Project> {
    let card = this.cards.get(project);
    if (!card) {
      card = { title: project.name, data: project };
      this.cards.set(project, card);
    }
    card.classlist = this.store.stats(project).help ? ['help'] : [];
    return card;
  }
}
