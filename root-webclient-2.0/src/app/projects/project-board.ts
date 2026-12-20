import { Component, Injector, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Board, BoardCard, BoardColumn, CardDragDropEvent } from 'ng-hub-ui-board';
import { map } from 'rxjs';
import { ModalService, ToastService } from '../ui/overlays';
import { Project, Task, TaskStatus } from './projects-data';
import { ProjectsStore } from './projects-store';

const COLUMNS: Omit<BoardColumn<Task>, 'cards'>[] = [
  { title: 'Planning', description: 'Not started yet', data: 'planning' },
  { title: 'In progress', description: 'Someone is on it', data: 'in-progress' },
  { title: 'Done', description: 'Finished', data: 'done' },
];

const NEXT: Record<TaskStatus, TaskStatus> = {
  planning: 'in-progress',
  'in-progress': 'done',
  done: 'done',
};

@Component({
  selector: 'app-project-board',
  standalone: false,
  templateUrl: './project-board.html',
})
export class ProjectBoard {
  protected readonly store = inject(ProjectsStore);
  protected readonly modals = inject(ModalService);
  private readonly toast = inject(ToastService);
  private readonly injector = inject(Injector);
  private readonly route = inject(ActivatedRoute);

  private readonly id = toSignal(this.route.paramMap.pipe(map((params) => params.get('id'))), {
    initialValue: this.route.snapshot.paramMap.get('id'),
  });
  protected readonly project = computed(() => this.store.find(this.id()));

  // One card per task for the whole visit, so the board can track cards by identity and keep keyboard focus.
  private readonly cards = new Map<Task, BoardCard<Task>>();
  protected readonly board = computed<Board<Task> | undefined>(() => {
    const project = this.project();
    if (!project) {
      return undefined;
    }
    // Only members can move cards. Their action buttons still explain why.
    const locked = !this.store.isMember(project);
    return {
      title: project.name,
      columns: COLUMNS.map((column) => ({
        ...column,
        cardSortingDisabled: locked,
        cards: project.tasks
          .filter((item) => item.status === column.data)
          .map((item) => this.card(item)),
      })),
    };
  });

  protected readonly newTitle = signal('');
  protected readonly newPoints = signal(2);
  protected readonly newHelp = signal(false);
  private readonly submitted = signal(false);
  protected readonly titleError = computed(() =>
    this.submitted() && this.newTitle().trim().length < 3
      ? 'Give the task a name of at least 3 characters.'
      : null,
  );

  protected join(project: Project) {
    this.store.join(project);
    this.toast.show(`Joined ${project.name}. You can now move its cards and take tasks.`, 'ok');
  }

  protected memberNames(project: Project) {
    return project.members.map((person) => this.store.name(person)).join(', ');
  }

  protected action(item: Task) {
    if (!item.assignee) {
      return 'Take it';
    }
    return item.status === 'planning' ? 'Start' : 'Mark done';
  }

  protected advance(project: Project, item: Task) {
    if (!this.store.isMember(project)) {
      this.toast.show('Join the project to work on its tasks.');
      return;
    }
    if (!item.assignee) {
      this.store.take(item);
      this.toast.show(`“${item.title}” is yours now.`, 'ok');
      return;
    }
    const status = NEXT[item.status];
    this.store.moveTask(project, item, status);
    this.toast.show(
      status === 'done' ? `“${item.title}” is done.` : `“${item.title}” moved to In progress.`,
      'ok',
    );
    this.focus(item, true);
  }

  protected moved({ item, container, previousContainer, currentIndex }: CardDragDropEvent<Task>) {
    const project = this.project()!;
    const moved = item.data.data!;
    const next = container.data.cards[currentIndex + 1]?.data ?? null;
    const { taken, reopened } = this.store.moveTask(project, moved, container.data.data, next);
    if (container.data === previousContainer.data) {
      return;
    }
    const where = container.data.title;
    let message = taken
      ? `“${moved.title}” is yours now and moved to ${where}.`
      : `“${moved.title}” moved to ${where}.`;
    if (reopened) {
      message += ` ${project.name} is back in progress.`;
    }
    this.toast.show(message, 'ok');
  }

  protected openAddTask() {
    this.newTitle.set('');
    this.newPoints.set(2);
    this.newHelp.set(false);
    this.submitted.set(false);
    this.modals.open('add-task');
  }

  protected addTask(project: Project) {
    this.submitted.set(true);
    const title = this.newTitle().trim();
    if (this.titleError()) {
      return;
    }
    const { reopened } = this.store.addTask(project, title, this.newPoints(), this.newHelp());
    this.modals.close();
    this.toast.show(
      reopened
        ? `Added “${title}” to Planning. ${project.name} is back in progress.`
        : `Added “${title}” to Planning.`,
      'ok',
    );
    this.focus(project.tasks[project.tasks.length - 1], false);
  }

  /** Puts focus back on a card after it moved columns, so keyboard users keep their place. */
  private focus(item: Task, preferButton: boolean) {
    afterNextRender(
      () => {
        const card = document
          .querySelector(`[data-task="${item.id}"]`)
          ?.closest<HTMLElement>('.hub-board__card');
        const target = (preferButton && card?.querySelector<HTMLElement>('button')) || card;
        target?.focus();
      },
      { injector: this.injector },
    );
  }

  private card(item: Task): BoardCard<Task> {
    let card = this.cards.get(item);
    if (!card) {
      card = { title: item.title, data: item };
      this.cards.set(item, card);
    }
    card.classlist = item.help && item.status !== 'done' ? ['help'] : [];
    return card;
  }
}
