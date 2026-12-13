import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WikiRoutingModule } from './wiki-routing-module';
import { Wiki } from './wiki';

@NgModule({
  declarations: [Wiki],
  imports: [CommonModule, WikiRoutingModule],
})
export class WikiModule {}
