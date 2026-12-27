import { TestBed } from '@angular/core/testing';
import Keycloak from 'keycloak-js';
import { vi } from 'vitest';
import { KeycloakAuthAdapter } from './keycloak-auth.adapter';

describe('KeycloakAuthAdapter', () => {
  let mockKeycloak: {
    authenticated: boolean;
    token: string | undefined;
    tokenParsed: Record<string, unknown> | undefined;
    login: ReturnType<typeof vi.fn>;
    logout: ReturnType<typeof vi.fn>;
    updateToken: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    mockKeycloak = {
      authenticated: true,
      token: 'jwt-abc',
      tokenParsed: { sub: 'u1', preferred_username: 'admin' },
      login: vi.fn().mockResolvedValue(undefined),
      logout: vi.fn().mockResolvedValue(undefined),
      updateToken: vi.fn().mockResolvedValue(true),
    };

    TestBed.configureTestingModule({
      providers: [
        KeycloakAuthAdapter,
        { provide: Keycloak, useValue: mockKeycloak },
      ],
    });
  });

  it('should delegate auth state, claims, login, logout, and refresh to Keycloak', async () => {
    const adapter = TestBed.inject(KeycloakAuthAdapter);

    expect(adapter.mode).toBe('keycloak');
    expect(adapter.isAuthenticated()).toBe(true);
    expect(adapter.getToken()).toBe('jwt-abc');
    expect(adapter.getTokenClaims()?.preferred_username).toBe('admin');

    await adapter.login();
    expect(mockKeycloak.login).toHaveBeenCalledTimes(1);

    await adapter.logout();
    expect(mockKeycloak.logout).toHaveBeenCalledTimes(1);

    expect(await adapter.refreshToken(60)).toBe(true);
    expect(mockKeycloak.updateToken).toHaveBeenCalledWith(60);

    mockKeycloak.authenticated = false;
    mockKeycloak.token = undefined;
    mockKeycloak.tokenParsed = undefined;

    expect(adapter.isAuthenticated()).toBe(false);
    expect(adapter.getToken()).toBeNull();
    expect(adapter.getTokenClaims()).toBeNull();
    expect(await adapter.refreshToken()).toBe(false);
  });
});
