import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-pub',
  standalone: false,
  templateUrl: './pub.html',
})
export class Pub {
  protected readonly day = signal('16');
  protected readonly crewTitle = computed(() => {
    const labels: Record<string, string> = {
      '16': 'Wednesday 16 December',
      '23': 'Wednesday 23 December',
      '30': 'Wednesday 30 December',
      '6': 'Wednesday 6 January',
    };
    return `Crew for ${labels[this.day()] ?? this.day()}`;
  });
  protected readonly stock = signal<Record<string, string>>({
    water: 'enough',
    beer: 'low',
    juice: 'low',
    soft: 'enough',
    snacks: 'out',
  });

  protected setStock(item: string, level: string) {
    this.stock.update((current) => ({ ...current, [item]: level }));
  }
}
