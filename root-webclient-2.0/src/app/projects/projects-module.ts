import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HubBoardModule } from 'ng-hub-ui-board';

import { ProjectsRoutingModule } from './projects-routing-module';
import { Projects } from './projects';

@NgModule({
  declarations: [Projects],
  imports: [UiModule, CommonModule, HubBoardModule, ProjectsRoutingModule],
})
export class ProjectsModule {}
