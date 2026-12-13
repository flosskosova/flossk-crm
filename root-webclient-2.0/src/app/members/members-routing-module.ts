import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Members } from './members';

const routes: Routes = [{ path: '', component: Members }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MembersRoutingModule {}
