import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '../../testing/keycloak-test.mock';
import { roleGuard } from './role.guard';

describe('roleGuard', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(() => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMockKeycloak(keycloak)],
    });
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should enforce authentication and RBAC roles with /forbidden redirect', () => {
    const authService = TestBed.inject(AuthService);
    const adminRoute = { data: { roles: ['admin'] } } as unknown as ActivatedRouteSnapshot;
    const openRoute = { data: {} } as unknown as ActivatedRouteSnapshot;
    const state = { url: '/admin' } as unknown as RouterStateSnapshot;

    const toLogin = TestBed.runInInjectionContext(() => roleGuard(adminRoute, state));
    expect((toLogin as UrlTree).toString()).toBe('/login');

    keycloak.authenticateAs('user');
    authService.syncUser();
    const toForbidden = TestBed.runInInjectionContext(() => roleGuard(adminRoute, state));
    expect((toForbidden as UrlTree).toString()).toBe('/forbidden?required=admin');
    expect(TestBed.runInInjectionContext(() => roleGuard(openRoute, state))).toBe(true);

    keycloak.authenticateAs('admin');
    authService.syncUser();
    expect(TestBed.runInInjectionContext(() => roleGuard(adminRoute, state))).toBe(true);
  });
});
