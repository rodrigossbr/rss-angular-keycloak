import { InjectionToken } from '@angular/core';

export type AuthMode = 'keycloak' | 'demo';

export type DemoPersonaId = 'admin' | 'user';

export interface DemoPersona {
  readonly id: DemoPersonaId;
  readonly username: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly roles: readonly string[];
  readonly subtitle: string;
}

export const DEMO_PERSONAS: Readonly<Record<DemoPersonaId, DemoPersona>> = {
  admin: {
    id: 'admin',
    username: 'admin',
    firstName: 'rodrigo',
    lastName: 'da silva santos',
    email: 'admin@rssdev.com.br',
    roles: ['admin', 'user'],
    subtitle: 'Acesso total: Dashboard, Token JWT, API de Auditoria e Console Admin',
  },
  user: {
    id: 'user',
    username: 'user',
    firstName: 'maria',
    lastName: 'de souza',
    email: 'maria@rssdev.com.br',
    roles: ['user'],
    subtitle: 'Acesso padrão: bloqueado no Console Admin (HTTP 403) para testar RBAC',
  },
};

export interface KeycloakTokenClaims {
  readonly sub?: string;
  readonly iss?: string;
  readonly aud?: string | readonly string[];
  readonly azp?: string;
  readonly typ?: string;
  readonly iat?: number;
  readonly exp?: number;
  readonly preferred_username?: string;
  readonly email?: string;
  readonly email_verified?: boolean;
  readonly given_name?: string;
  readonly family_name?: string;
  readonly name?: string;
  readonly realm_access?: {
    readonly roles?: readonly string[];
  };
}

export interface AuthProviderAdapter {
  readonly mode: AuthMode;
  isAuthenticated(): boolean;
  getToken(): string | null;
  getTokenClaims(): KeycloakTokenClaims | null;
  login(personaId?: DemoPersonaId): Promise<void>;
  logout(): Promise<void>;
  refreshToken(minValiditySeconds?: number): Promise<boolean>;
}

export const AUTH_PROVIDER = new InjectionToken<AuthProviderAdapter>('AUTH_PROVIDER');
