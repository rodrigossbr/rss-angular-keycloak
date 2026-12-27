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
import { redirectGuard } from './redirect.guard';

describe('redirectGuard', () => {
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

  it('should allow unauthenticated users and redirect authenticated users to /dashboard', () => {
    const route = {} as unknown as ActivatedRouteSnapshot;
    const state = { url: '/login' } as unknown as RouterStateSnapshot;

    expect(TestBed.runInInjectionContext(() => redirectGuard(route, state))).toBe(true);

    keycloak.authenticateAs('admin');
    const redirected = TestBed.runInInjectionContext(() => redirectGuard(route, state));
    expect(redirected instanceof UrlTree).toBe(true);
    expect((redirected as UrlTree).toString()).toBe('/dashboard');
  });
});
