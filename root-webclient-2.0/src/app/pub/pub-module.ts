import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PubRoutingModule } from './pub-routing-module';
import { Pub } from './pub';

@NgModule({
  declarations: [Pub],
  imports: [CommonModule, PubRoutingModule],
})
export class PubModule {}
