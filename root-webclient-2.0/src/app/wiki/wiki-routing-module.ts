import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Wiki } from './wiki';

const routes: Routes = [{ path: '', component: Wiki }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WikiRoutingModule {}
