import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfileRoutingModule } from './profile-routing-module';
import { Profile } from './profile';

@NgModule({
  declarations: [Profile],
  imports: [UiModule, CommonModule, ProfileRoutingModule],
})
export class ProfileModule {}
