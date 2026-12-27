import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable } from '@angular/core';
import { StateStoreService } from '@rssbr/state-store';

export type ThemeMode = 'dark' | 'light';

export interface ThemeState {
  mode: ThemeMode;
}

@Injectable({
  providedIn: 'root',
})
export class ThemeService extends StateStoreService<ThemeState> {
  private readonly document = inject(DOCUMENT);

  public readonly mode = this.select((state) => state.mode);
  public readonly isDark = computed(() => this.mode() === 'dark');

  public constructor() {
    super('rss-angular-keycloak', 'theme', {
      storage: 'local',
      ttlMs: null,
      syncTabs: true,
    });

    effect(() => {
      const light = this.mode() === 'light';
      this.document.documentElement.classList.toggle('light-theme', light);
    });
  }

  public override initialState(): ThemeState {
    return { mode: 'dark' };
  }

  public toggleTheme(): void {
    this.update((current) => ({
      mode: current.mode === 'dark' ? 'light' : 'dark',
    }));
  }
}
