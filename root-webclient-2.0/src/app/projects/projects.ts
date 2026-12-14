import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly pillar = signal('all');
  protected readonly helpOnly = signal(false);
  protected readonly projects = [
    { pillar: 'Community', name: 'root.flossk.org', summary: 'One account and one home for every FLOSSK system.', done: 2, total: 8, help: '2 need help', people: ['VM', 'BH', 'ES'], lead: 'Valmir Mustafa', joined: true },
    { pillar: 'Community', name: 'SFK 2027', summary: 'Software Freedom Kosova, planned for June 2027.', done: 0, total: 5, help: '2 need help', people: ['VM', 'DM', 'LB'], lead: 'Valmir Mustafa', joined: true },
    { pillar: 'Education and skills', name: 'Kompjutera për Krejt', summary: 'Bridging the digital gap.', done: 1, total: 3, help: '1 needs help', people: ['DM', 'ES'], lead: 'Drita M.', joined: false },
    { pillar: 'Education and skills', name: 'OpenStreetMap mapathons', summary: 'Mapping Kosovo with the OSM Kosovo group.', done: 1, total: 3, help: '1 needs help', people: ['AK', 'LB'], lead: 'Arta K.', joined: false },
    { pillar: 'Advocacy', name: 'BSides Prishtina', summary: 'Security community conference in May.', done: 0, total: 2, help: '1 needs help', people: ['ES'], lead: 'Endrit S.', joined: false },
    { pillar: 'Education and skills', name: 'FOSS Young Makers Lab', summary: 'Arduino for children at the Hackerspace.', done: 1, total: 2, help: '1 needs help', people: ['AK', 'DM'], lead: 'Arta K.', joined: false },
  ];
  protected readonly visible = computed(() =>
    this.projects.filter((project) => {
      const pillarOk = this.pillar() === 'all' || project.pillar === this.pillar();
      const helpOk = !this.helpOnly() || project.help !== '0 need help';
      return pillarOk && helpOk;
    }),
  );
}
