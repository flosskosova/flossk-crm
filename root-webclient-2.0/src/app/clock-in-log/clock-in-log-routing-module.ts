import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClockInLog } from './clock-in-log';

const routes: Routes = [{ path: '', component: ClockInLog }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClockInLogRoutingModule {}
