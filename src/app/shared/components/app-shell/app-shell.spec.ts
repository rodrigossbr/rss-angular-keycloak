import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AUTH_PROVIDER, AuthService, MockOidcAuthAdapter } from '@core/auth';
import { AppShell } from './app-shell';

describe('AppShell', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AppShell],
      providers: [
        provideRouter([
          { path: 'login', component: AppShell },
          { path: 'dashboard', component: AppShell },
        ]),
        { provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should render navigation, toggle theme, switch demo persona, and logout', async () => {
    const auth = TestBed.inject(AuthService);
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    await auth.login('admin');

    const fixture = TestBed.createComponent(AppShell);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Rodrigo da Silva Santos');
    expect(el.textContent).toContain('Demo OIDC');

    const themeBtn = el.querySelector<HTMLButtonElement>('.icon-btn');
    themeBtn?.click();
    fixture.detectChanges();
    expect(document.documentElement.classList.contains('light-theme')).toBe(true);

    const component = fixture.componentInstance as unknown as {
      switchDemoPersona: (id: 'admin' | 'user') => Promise<void>;
      logout: () => Promise<void>;
    };

    await component.switchDemoPersona('user');
    expect(auth.state().username).toBe('user');
    expect(navSpy).toHaveBeenCalledWith(['/dashboard']);

    await component.logout();
    expect(auth.isAuthenticated()).toBe(false);
    expect(navSpy).toHaveBeenCalledWith(['/login']);
  });
});
