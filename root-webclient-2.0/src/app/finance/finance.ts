import { Component, inject } from '@angular/core';
import { ModalService, ToastService } from '../ui/overlays';

@Component({
  selector: 'app-finance',
  standalone: false,
  templateUrl: './finance.html',
})
export class Finance {
  protected readonly modals = inject(ModalService);
  private readonly toast = inject(ToastService);

  protected sign() {
    this.toast.show('Signed as Board in this demo.', 'ok');
    this.modals.close();
  }
}
