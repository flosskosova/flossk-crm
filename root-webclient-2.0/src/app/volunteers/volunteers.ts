import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-volunteers',
  standalone: false,
  templateUrl: './volunteers.html',
})
export class Volunteers {
  protected readonly day = signal('1');
}
