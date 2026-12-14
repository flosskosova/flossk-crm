import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PubRoutingModule } from './pub-routing-module';
import { Pub } from './pub';

@NgModule({
  declarations: [Pub],
  imports: [UiModule, CommonModule, PubRoutingModule],
})
export class PubModule {}
