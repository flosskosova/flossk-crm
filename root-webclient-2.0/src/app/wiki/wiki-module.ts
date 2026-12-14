import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WikiRoutingModule } from './wiki-routing-module';
import { Wiki } from './wiki';

@NgModule({
  declarations: [Wiki],
  imports: [UiModule, CommonModule, WikiRoutingModule],
})
export class WikiModule {}
