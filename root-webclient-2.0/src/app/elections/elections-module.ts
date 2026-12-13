import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ElectionsRoutingModule } from './elections-routing-module';
import { Elections } from './elections';

@NgModule({
  declarations: [Elections],
  imports: [CommonModule, ElectionsRoutingModule],
})
export class ElectionsModule {}
