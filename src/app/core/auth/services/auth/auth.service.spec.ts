import { TestBed } from '@angular/core/testing';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '../../testing/keycloak-test.mock';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let keycloak: MockKeycloakInstance;

  beforeEach(() => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    TestBed.configureTestingModule({
      providers: [provideMockKeycloak(keycloak)],
    });
    service = TestBed.inject(AuthService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should sync Keycloak session, roles, refresh token, login, and logout via @rssbr/state-store', async () => {
    expect(service.isAuthenticated()).toBe(false);
    expect(service.fullName()).toBe('Usuário');
    expect(service.hasAnyRole([])).toBe(true);
    expect(service.getAccessToken()).toBeNull();
    expect(service.getTokenClaims()).toBeNull();

    service.syncUser();
    expect(service.isAuthenticatedSignal()).toBe(false);
    expect(await service.refreshSession()).toBe(false);

    await service.login('/admin');
    const loginCall = keycloak.login.mock.calls[0]?.[0] as { redirectUri?: string } | undefined;
    expect(loginCall?.redirectUri).toContain('/admin');

    keycloak.authenticateAs('admin');
    service.syncUser();

    expect(service.isAuthenticated()).toBe(true);
    expect(service.isAuthenticatedSignal()).toBe(true);
    expect(service.hasRole('admin')).toBe(true);
    expect(service.hasAnyRole(['admin'])).toBe(true);
    expect(service.hasRoleSignal('admin')()).toBe(true);
    expect(service.fullName()).toBe('rodrigo da silva santos');
    expect(service.getAccessToken()).toBeTruthy();
    expect(service.getTokenClaims()?.preferred_username).toBe('admin');

    expect(await service.refreshSession(30)).toBe(true);
    expect(keycloak.updateToken).toHaveBeenCalledWith(30);

    keycloak.updateToken.mockResolvedValueOnce(false);
    expect(await service.refreshSession()).toBe(false);

    keycloak.tokenParsed = { preferred_username: 'guest-only' };
    service.syncUser();
    expect(service.fullName()).toBe('guest-only');
    expect(service.roles()).toEqual([]);

    await service.logout();
    const logoutCall = keycloak.logout.mock.calls[0]?.[0] as { redirectUri?: string } | undefined;
    expect(logoutCall?.redirectUri).toContain('/login');
    expect(service.roles()).toEqual([]);
  });
});
