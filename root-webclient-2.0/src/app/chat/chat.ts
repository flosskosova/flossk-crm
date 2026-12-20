import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-chat',
  standalone: false,
  templateUrl: './chat.html',
})
export class Chat {
  protected readonly channels = [
    { name: 'town-square', unread: 0 },
    { name: 'pub', unread: 1 },
    { name: 'root-platform', unread: 1 },
    { name: 'sfk-2027', unread: 0 },
    { name: 'board', unread: 0 },
  ];
  // Project boards link to their channel with ?channel=.
  private readonly linked = inject(ActivatedRoute).snapshot.queryParamMap.get('channel');
  protected readonly active = signal(
    this.channels.some((channel) => channel.name === this.linked) ? this.linked! : 'town-square',
  );
}
