import { Component, inject, signal } from '@angular/core';
import { ModalService, ToastService } from '../ui/overlays';

@Component({
  selector: 'app-events',
  standalone: false,
  templateUrl: './events.html',
})
export class Events {
  protected readonly modals = inject(ModalService);
  private readonly toast = inject(ToastService);
  protected readonly name = signal('');
  protected readonly when = signal('');

  protected save() {
    const title = this.name().trim() || 'Untitled event';
    this.toast.show(title + ' saved in this demo only.', 'ok');
    this.name.set('');
    this.when.set('');
    this.modals.close();
  }
}
