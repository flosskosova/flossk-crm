import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EventsRoutingModule } from './events-routing-module';
import { Events } from './events';

@NgModule({
  declarations: [Events],
  imports: [UiModule, CommonModule, EventsRoutingModule],
})
export class EventsModule {}
