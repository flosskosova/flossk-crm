import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MembersRoutingModule } from './members-routing-module';
import { Members } from './members';

@NgModule({
  declarations: [Members],
  imports: [CommonModule, MembersRoutingModule],
})
export class MembersModule {}
