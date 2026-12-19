import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MembershipApplication } from './membership-application';

const routes: Routes = [{ path: '', component: MembershipApplication }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MembershipApplicationRoutingModule {}
