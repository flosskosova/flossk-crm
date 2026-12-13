import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Volunteers } from './volunteers';

const routes: Routes = [{ path: '', component: Volunteers }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VolunteersRoutingModule {}
