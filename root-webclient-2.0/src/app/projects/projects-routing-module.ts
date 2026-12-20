import { NgModule, inject } from '@angular/core';
import { ResolveFn, RouterModule, Routes } from '@angular/router';
import { ProjectBoard } from './project-board';
import { Projects } from './projects';
import { ProjectsStore } from './projects-store';

const projectTitle: ResolveFn<string> = (route) =>
  inject(ProjectsStore).find(route.paramMap.get('id'))?.name ?? 'Project not found';

const routes: Routes = [
  { path: '', component: Projects },
  { path: ':id', component: ProjectBoard, title: projectTitle },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjectsRoutingModule {}
