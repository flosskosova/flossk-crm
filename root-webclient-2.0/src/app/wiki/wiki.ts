import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-wiki',
  standalone: false,
  templateUrl: './wiki.html',
})
export class Wiki {
  protected readonly pages = [
    'Main Page',
    'Prishtina Hackerspace',
    'Root.flossk.org',
    'SFK 2027',
    'Kompjutera për Krejt',
    'OpenStreetMap Kosovo',
  ];
  protected readonly users = ['Valmir Mustafa', 'Arta K.', 'Endrit S.', 'Drita M.', 'Blerim H.'];
  // Project boards link to their page with ?page=.
  private readonly linked = inject(ActivatedRoute).snapshot.queryParamMap.get('page');
  protected readonly page = signal(
    this.linked && this.pages.includes(this.linked) ? this.linked : 'Main Page',
  );
}
