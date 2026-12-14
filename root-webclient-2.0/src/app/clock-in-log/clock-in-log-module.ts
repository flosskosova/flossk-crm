import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClockInLogRoutingModule } from './clock-in-log-routing-module';
import { ClockInLog } from './clock-in-log';

@NgModule({
  declarations: [ClockInLog],
  imports: [UiModule, CommonModule, ClockInLogRoutingModule],
})
export class ClockInLogModule {}
