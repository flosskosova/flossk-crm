import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VolunteersRoutingModule } from './volunteers-routing-module';
import { Volunteers } from './volunteers';

@NgModule({
  declarations: [Volunteers],
  imports: [UiModule, CommonModule, VolunteersRoutingModule],
})
export class VolunteersModule {}
