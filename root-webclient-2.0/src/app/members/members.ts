import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-members',
  standalone: false,
  templateUrl: './members.html',
})
export class Members {
  protected readonly tab = signal('directory');
  protected readonly filter = signal('everyone');
  protected readonly members = [
    { initials: 'VM', name: 'Valmir Mustafa', tier: 3, tierLabel: 'Board · Admin', points: '176 points this year', skills: ['Events', 'Partnerships', 'Fundraising'], group: 'board' },
    { initials: 'AK', name: 'Arta K.', tier: 3, tierLabel: 'Board', points: '133 points this year', skills: ['OpenStreetMap', 'Electronics'], group: 'board' },
    { initials: 'ES', name: 'Endrit S.', tier: 2, tierLabel: 'Full Member', points: '181 points this year', skills: ['InfoSec', 'CTF', 'Linux'], group: 'full' },
    { initials: 'DM', name: 'Drita M.', tier: 2, tierLabel: 'Full Member', points: '143 points this year', skills: ['Design', 'Workshops'], group: 'full' },
    { initials: 'BH', name: 'Blerim H.', tier: 1, tierLabel: 'Contributing Member', points: '312 points this year', skills: ['.NET', 'Angular', 'PostgreSQL'], group: 'contributing' },
    { initials: 'LB', name: 'Lirie B.', tier: 1, tierLabel: 'Contributing Member', points: '94 points this year', skills: ['Python', 'Writing'], group: 'contributing' },
    { initials: 'GT', name: 'Genc T.', tier: 0, tierLabel: 'Community', points: '13 points this year', skills: ['Arduino'], group: 'community' },
    { initials: 'MD', name: 'Mira D.', tier: 0, tierLabel: 'Community', points: '6 points this year', skills: ['Photography'], group: 'community' },
  ] as const;
}
