import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AUTH_PROVIDER } from '../../models/auth-provider.model';
import { MockOidcAuthAdapter } from '../../adapters/mock-oidc-auth/mock-oidc-auth.adapter';
import { AuthService } from '../../services/auth/auth.service';
import { redirectGuard } from './redirect.guard';

describe('redirectGuard', () => {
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

  it('should allow unauthenticated users and redirect authenticated users to /dashboard', async () => {
    const authService = TestBed.inject(AuthService);
    const route = {} as unknown as ActivatedRouteSnapshot;
    const state = { url: '/login' } as unknown as RouterStateSnapshot;

    expect(TestBed.runInInjectionContext(() => redirectGuard(route, state))).toBe(true);

    await authService.login('admin');
    const redirected = TestBed.runInInjectionContext(() => redirectGuard(route, state));
    expect(redirected instanceof UrlTree).toBe(true);
    expect((redirected as UrlTree).toString()).toBe('/dashboard');
  });
});
