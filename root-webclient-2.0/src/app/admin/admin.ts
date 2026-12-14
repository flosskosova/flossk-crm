import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.html',
})
export class Admin {
  protected readonly tab = signal('grants');
}
