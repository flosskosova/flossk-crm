import { Injectable, signal } from '@angular/core';

export type ThemeChoice = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'flossk-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly choice = signal<ThemeChoice>(this.read());

  constructor() {
    this.apply(this.choice());
  }

  setChoice(choice: string) {
    const next: ThemeChoice = choice === 'light' || choice === 'dark' ? choice : 'system';
    this.choice.set(next);
    localStorage.setItem(STORAGE_KEY, next);
    this.apply(next);
  }

  private read(): ThemeChoice {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
  }

  private apply(choice: ThemeChoice) {
    const root = document.documentElement;
    if (choice === 'system') {
      delete root.dataset['theme'];
    } else {
      root.dataset['theme'] = choice;
    }
  }
}
