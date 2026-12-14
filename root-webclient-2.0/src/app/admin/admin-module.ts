import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Admin } from './admin';

@NgModule({
  declarations: [Admin],
  imports: [UiModule, CommonModule, AdminRoutingModule],
})
export class AdminModule {}
