import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Elections } from './elections';

const routes: Routes = [{ path: '', component: Elections }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ElectionsRoutingModule {}
