import { UiModule } from '../ui/ui-module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ChatRoutingModule } from './chat-routing-module';
import { Chat } from './chat';

@NgModule({
  declarations: [Chat],
  imports: [UiModule, CommonModule, ChatRoutingModule],
})
export class ChatModule {}
