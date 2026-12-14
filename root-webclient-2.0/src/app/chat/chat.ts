import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-chat',
  standalone: false,
  templateUrl: './chat.html',
})
export class Chat {
  protected readonly active = signal('town-square');
  protected readonly channels = [
    { name: 'town-square', unread: 0 },
    { name: 'pub', unread: 1 },
    { name: 'root-platform', unread: 1 },
    { name: 'sfk-2027', unread: 0 },
    { name: 'board', unread: 0 },
  ];
}
