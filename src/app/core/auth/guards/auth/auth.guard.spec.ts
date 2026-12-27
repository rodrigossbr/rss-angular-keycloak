import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '../../testing/keycloak-test.mock';
import { authGuard } from './auth.guard';

describe('authGuard', () => {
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

  it('should redirect unauthenticated users to /login with returnUrl and allow authenticated users', () => {
    const route = {} as unknown as ActivatedRouteSnapshot;
    const state = { url: '/admin' } as unknown as RouterStateSnapshot;

    const blocked = TestBed.runInInjectionContext(() => authGuard(route, state));
    expect(blocked instanceof UrlTree).toBe(true);
    expect((blocked as UrlTree).toString()).toBe('/login?returnUrl=%2Fadmin');

    keycloak.authenticateAs('user');
    const allowed = TestBed.runInInjectionContext(() => authGuard(route, state));
    expect(allowed).toBe(true);
  });
});
