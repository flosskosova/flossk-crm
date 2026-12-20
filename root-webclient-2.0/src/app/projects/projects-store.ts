import { Injectable, signal } from '@angular/core';
import {
  ME,
  PEOPLE,
  Project,
  ProjectStatus,
  Task,
  TaskStatus,
  seedProjects,
  task,
} from './projects-data';

export interface ProjectStats {
  done: number;
  total: number;
  help: number;
}

/**
 * Projects and their tasks for the session. ng-hub-ui-board moves cards inside the arrays it is given, so the model
 * stays mutable and every change bumps `version`; reads go through methods that track it.
 */
@Injectable({ providedIn: 'root' })
export class ProjectsStore {
  private readonly version = signal(0);
  private readonly projects = seedProjects();

  all(): readonly Project[] {
    this.version();
    return this.projects;
  }

  find(id: string | null | undefined): Project | undefined {
    return this.all().find((project) => project.id === id);
  }

  stats(project: Project): ProjectStats {
    this.version();
    const tasks = project.tasks;
    return {
      done: tasks.filter((item) => item.status === 'done').length,
      total: tasks.length,
      help: tasks.filter((item) => item.help && item.status !== 'done').length,
    };
  }

  isMember(project: Project): boolean {
    this.version();
    return project.members.includes(ME);
  }

  name(initials: string): string {
    return PEOPLE[initials] ?? initials;
  }

  join(project: Project) {
    if (!project.members.includes(ME)) {
      // A new array, so inputs bound to the member list see the change.
      project.members = [...project.members, ME];
      this.changed();
    }
  }

  /** Moves a project to another status column, placed before `before` or at the end. */
  moveProject(project: Project, status: ProjectStatus, before: Project | null) {
    move(this.projects, project, before);
    project.status = status;
    this.changed();
  }

  /** Assigns the task to the current member. */
  take(item: Task) {
    item.assignee = ME;
    item.help = false;
    this.changed();
  }

  /**
   * Moves a task to `status`, placed before `before` or at the end of that column. Starting a task nobody has taken
   * assigns it to the current member, and an unfinished task reopens a completed project.
   */
  moveTask(project: Project, item: Task, status: TaskStatus, before: Task | null = null) {
    const result = { taken: false, reopened: false };
    move(project.tasks, item, before);
    if (item.status !== status) {
      if (status !== 'planning' && !item.assignee) {
        item.assignee = ME;
        item.help = false;
        result.taken = true;
      }
      if (status === 'done') {
        item.help = false;
      }
      item.status = status;
      result.reopened = this.reopen(project);
    }
    this.changed();
    return result;
  }

  addTask(project: Project, title: string, points: number, help: boolean) {
    project.tasks.push(task(title, 'planning', null, points, help));
    const reopened = this.reopen(project);
    this.changed();
    return { reopened };
  }

  private reopen(project: Project): boolean {
    if (project.status === 'completed' && project.tasks.some((item) => item.status !== 'done')) {
      project.status = 'in-progress';
      return true;
    }
    return false;
  }

  private changed() {
    this.version.update((version) => version + 1);
  }
}

function move<T>(list: T[], item: T, before: T | null) {
  list.splice(list.indexOf(item), 1);
  list.splice(before ? list.indexOf(before) : list.length, 0, item);
}
