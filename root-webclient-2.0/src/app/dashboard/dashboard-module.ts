import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing-module';
import { Dashboard } from './dashboard';

@NgModule({
  declarations: [Dashboard],
  imports: [UiModule, CommonModule, DashboardRoutingModule],
})
export class DashboardModule {}
