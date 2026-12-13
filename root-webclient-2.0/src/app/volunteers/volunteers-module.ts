import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VolunteersRoutingModule } from './volunteers-routing-module';
import { Volunteers } from './volunteers';

@NgModule({
  declarations: [Volunteers],
  imports: [CommonModule, VolunteersRoutingModule],
})
export class VolunteersModule {}
