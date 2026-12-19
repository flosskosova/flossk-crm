import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UiModule } from '../ui/ui-module';

import { MembershipApplicationRoutingModule } from './membership-application-routing-module';
import { MembershipApplication } from './membership-application';

@NgModule({
  declarations: [MembershipApplication],
  imports: [UiModule, CommonModule, FormsModule, MembershipApplicationRoutingModule],
})
export class MembershipApplicationModule {}
