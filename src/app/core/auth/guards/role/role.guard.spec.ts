import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AUTH_PROVIDER } from '../../models/auth-provider.model';
import { MockOidcAuthAdapter } from '../../adapters/mock-oidc-auth/mock-oidc-auth.adapter';
import { AuthService } from '../../services/auth/auth.service';
import { roleGuard } from './role.guard';

describe('roleGuard', () => {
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

  it('should enforce authentication and RBAC roles with /forbidden redirect', async () => {
    const authService = TestBed.inject(AuthService);
    const adminRoute = { data: { roles: ['admin'] } } as unknown as ActivatedRouteSnapshot;
    const openRoute = { data: {} } as unknown as ActivatedRouteSnapshot;
    const state = { url: '/admin' } as unknown as RouterStateSnapshot;

    const toLogin = TestBed.runInInjectionContext(() => roleGuard(adminRoute, state));
    expect((toLogin as UrlTree).toString()).toBe('/login');

    await authService.login('user');
    const toForbidden = TestBed.runInInjectionContext(() => roleGuard(adminRoute, state));
    expect((toForbidden as UrlTree).toString()).toBe('/forbidden?required=admin');
    expect(TestBed.runInInjectionContext(() => roleGuard(openRoute, state))).toBe(true);

    await authService.login('admin');
    expect(TestBed.runInInjectionContext(() => roleGuard(adminRoute, state))).toBe(true);
  });
});
