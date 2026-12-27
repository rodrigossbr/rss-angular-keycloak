import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AUTH_PROVIDER } from '../../models/auth-provider.model';
import { MockOidcAuthAdapter } from '../../adapters/mock-oidc-auth/mock-oidc-auth.adapter';
import { AuthService } from '../../services/auth/auth.service';
import { authGuard } from './auth.guard';

describe('authGuard', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter },
      ],
    });
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should redirect unauthenticated users to /login with returnUrl and allow authenticated users', async () => {
    const authService = TestBed.inject(AuthService);
    const route = {} as unknown as ActivatedRouteSnapshot;
    const state = { url: '/admin' } as unknown as RouterStateSnapshot;

    const blocked = TestBed.runInInjectionContext(() => authGuard(route, state));
    expect(blocked instanceof UrlTree).toBe(true);
    expect((blocked as UrlTree).toString()).toBe('/login?returnUrl=%2Fadmin');

    await authService.login('user');
    const allowed = TestBed.runInInjectionContext(() => authGuard(route, state));
    expect(allowed).toBe(true);
  });
});
