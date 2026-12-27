import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AUTH_PROVIDER, AuthService, MockOidcAuthAdapter } from '@core/auth';
import { Forbidden } from './forbidden';

describe('Forbidden', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Forbidden],
      providers: [
        provideRouter([]),
        { provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should display HTTP 403 roles info and allow switching to Admin in demo mode', async () => {
    const auth = TestBed.inject(AuthService);
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    await auth.login('user');

    const fixture = TestBed.createComponent(Forbidden);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('HTTP 403');
    expect(el.textContent).toContain('admin');

    const switchBtn = el.querySelector<HTMLButtonElement>('button.rss-btn-primary');
    switchBtn?.click();
    await fixture.whenStable();

    expect(auth.hasRole('admin')).toBe(true);
    expect(navSpy).toHaveBeenCalledWith(['/admin']);
  });
});
