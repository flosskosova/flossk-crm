import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProjectsRoutingModule } from './projects-routing-module';
import { Projects } from './projects';

@NgModule({
  declarations: [Projects],
  imports: [UiModule, CommonModule, ProjectsRoutingModule],
})
export class ProjectsModule {}
