import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FinanceRoutingModule } from './finance-routing-module';
import { Finance } from './finance';

@NgModule({
  declarations: [Finance],
  imports: [UiModule, CommonModule, FinanceRoutingModule],
})
export class FinanceModule {}
