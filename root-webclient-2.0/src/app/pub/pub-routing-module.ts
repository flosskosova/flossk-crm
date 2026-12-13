import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Pub } from './pub';

const routes: Routes = [{ path: '', component: Pub }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PubRoutingModule {}
