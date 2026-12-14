import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-wiki',
  standalone: false,
  templateUrl: './wiki.html',
})
export class Wiki {
  protected readonly page = signal('Main Page');
  protected readonly pages = [
    'Main Page',
    'Prishtina Hackerspace',
    'Root.flossk.org',
    'SFK 2027',
    'Kompjutera për Krejt',
    'OpenStreetMap Kosovo',
  ];
  protected readonly users = ['Valmir Mustafa', 'Arta K.', 'Endrit S.', 'Drita M.', 'Blerim H.'];
}
