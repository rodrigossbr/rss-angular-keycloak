import Keycloak from 'keycloak-js';
import { vi } from 'vitest';
import { KeycloakTokenClaims } from '../models/user.state';

export interface MockKeycloakInstance {
  authenticated: boolean;
  token: string | undefined;
  tokenParsed: KeycloakTokenClaims | undefined;
  idTokenParsed: KeycloakTokenClaims | undefined;
  login: ReturnType<typeof vi.fn>;
  logout: ReturnType<typeof vi.fn>;
  updateToken: ReturnType<typeof vi.fn>;
  authenticateAs(role: 'admin' | 'user'): void;
  clearAuth(): void;
}

export function createMockKeycloak(): MockKeycloakInstance {
  const mock: MockKeycloakInstance = {
    authenticated: false,
    token: undefined,
    tokenParsed: undefined,
    idTokenParsed: undefined,
    login: vi.fn().mockResolvedValue(undefined),
    logout: vi.fn().mockResolvedValue(undefined),
    updateToken: vi.fn().mockResolvedValue(true),
    authenticateAs(role: 'admin' | 'user'): void {
      const now = Math.floor(Date.now() / 1000);
      mock.authenticated = true;
      mock.token = `eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJ1MSIsInByZWZlcnJlZF91c2VybmFtZSI6IiR7cm9sZX0ifQ.sig-${role}`;
      mock.tokenParsed =
        role === 'admin'
          ? {
              sub: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
              preferred_username: 'admin',
              email: 'admin@rssdev.com.br',
              given_name: 'rodrigo',
              family_name: 'da silva santos',
              iat: now,
              exp: now + 300,
              realm_access: {
                roles: [
                  'default-roles-rssrealm',
                  'offline_access',
                  'uma_authorization',
                  'admin',
                  'user',
                ],
              },
            }
          : {
              sub: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d',
              preferred_username: 'user',
              email: 'maria.souza@rssdev.example.com',
              given_name: 'maria fernanda',
              family_name: 'de souza',
              iat: now,
              exp: now + 300,
              realm_access: {
                roles: ['default-roles-rssrealm', 'offline_access', 'uma_authorization', 'user'],
              },
            };
      mock.idTokenParsed = mock.tokenParsed;
    },
    clearAuth(): void {
      mock.authenticated = false;
      mock.token = undefined;
      mock.tokenParsed = undefined;
      mock.idTokenParsed = undefined;
    },
  };

  return mock;
}

export function provideMockKeycloak(mock: MockKeycloakInstance) {
  return { provide: Keycloak, useValue: mock };
}
