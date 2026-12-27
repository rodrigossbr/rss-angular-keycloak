import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AUTH_PROVIDER, AuthService, MockOidcAuthAdapter } from '@core/auth';
import { Login } from './login';

describe('Login', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Login],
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

  it('should render demo personas, login and navigate to dashboard, and handle login failure', async () => {
    const auth = TestBed.inject(AuthService);
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    const fixture = TestBed.createComponent(Login);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('RSS Angular Keycloak');
    const personaButtons = el.querySelectorAll<HTMLButtonElement>('.persona-card');
    expect(personaButtons).toHaveLength(2);

    personaButtons[0].click();
    await fixture.whenStable();
    expect(auth.isAuthenticated()).toBe(true);
    expect(navSpy).toHaveBeenCalledWith('/dashboard');

    vi.spyOn(auth, 'login').mockRejectedValueOnce(new Error('Keycloak down'));
    const component = fixture.componentInstance as unknown as {
      login: () => Promise<void>;
    };
    await component.login();
    fixture.detectChanges();
    expect(el.textContent).toContain('Não foi possível conectar ao servidor Keycloak');
  });
});
