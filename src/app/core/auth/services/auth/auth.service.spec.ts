import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { KEYCLOAK_EVENT_SIGNAL, KeycloakEvent, KeycloakEventType } from 'keycloak-angular';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '../../testing/keycloak-test.mock';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let keycloak: MockKeycloakInstance;
  let keycloakEventSignal: ReturnType<typeof signal<KeycloakEvent>>;

  beforeEach(() => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    keycloakEventSignal = signal<KeycloakEvent>({
      type: KeycloakEventType.KeycloakAngularNotInitialized,
    });
    TestBed.configureTestingModule({
      providers: [
        provideMockKeycloak(keycloak),
        { provide: KEYCLOAK_EVENT_SIGNAL, useValue: keycloakEventSignal },
      ],
    });
    service = TestBed.inject(AuthService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should sync Keycloak session, filter internal roles, react to KEYCLOAK_EVENT_SIGNAL, refresh, login, and logout', async () => {
    TestBed.tick();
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

    // Simula Keycloak terminando init() de forma assíncrona e disparando Ready
    keycloak.authenticateAs('admin');
    keycloakEventSignal.set({ type: KeycloakEventType.Ready, args: true });
    TestBed.tick();

    expect(service.isAuthenticated()).toBe(true);
    expect(service.isAuthenticatedSignal()).toBe(true);
    expect(service.roles()).toEqual(['admin', 'user']);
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
    keycloak.idTokenParsed = undefined;
    service.syncUser();
    expect(service.fullName()).toBe('guest-only');
    expect(service.roles()).toEqual([]);

    // Evento AuthLogout limpa o store automaticamente
    keycloakEventSignal.set({ type: KeycloakEventType.AuthLogout });
    TestBed.tick();
    expect(service.isAuthenticatedSignal()).toBe(false);

    // isAuthenticated() auto-hidrata caso o estado ainda não tenha sincronizado
    keycloak.authenticateAs('admin');
    expect(service.isAuthenticated()).toBe(true);
    expect(service.isAuthenticatedSignal()).toBe(true);

    await service.logout();
    const logoutCall = keycloak.logout.mock.calls[0]?.[0] as { redirectUri?: string } | undefined;
    expect(logoutCall?.redirectUri).toContain('/login');
    expect(service.roles()).toEqual([]);
  });
});
