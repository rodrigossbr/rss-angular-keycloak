import { Injectable } from '@angular/core';
import {
  AuthProviderAdapter,
  DEMO_PERSONAS,
  DemoPersona,
  DemoPersonaId,
  KeycloakTokenClaims,
} from '../../models/auth-provider.model';

interface StoredMockSession {
  readonly personaId: DemoPersonaId;
  readonly token: string;
  readonly claims: KeycloakTokenClaims;
}

const DEMO_SESSION_KEY = 'rss-angular-keycloak:demo-oidc-session';
const TOKEN_LIFETIME_SECONDS = 300;

@Injectable()
export class MockOidcAuthAdapter implements AuthProviderAdapter {
  public readonly mode = 'demo' as const;
  private session: StoredMockSession | null = null;

  public constructor() {
    this.session = this.loadSession();
  }

  public isAuthenticated(): boolean {
    const active = this.getActiveSession();
    return active !== null;
  }

  public getToken(): string | null {
    return this.getActiveSession()?.token ?? null;
  }

  public getTokenClaims(): KeycloakTokenClaims | null {
    return this.getActiveSession()?.claims ?? null;
  }

  public login(personaId: DemoPersonaId = 'admin'): Promise<void> {
    const persona = DEMO_PERSONAS[personaId];
    const nextSession = this.createSession(persona);
    this.session = nextSession;
    this.saveSession(nextSession);
    return Promise.resolve();
  }

  public logout(): Promise<void> {
    this.session = null;
    this.clearSession();
    return Promise.resolve();
  }

  public refreshToken(): Promise<boolean> {
    const current = this.getActiveSession();
    if (!current) {
      return Promise.resolve(false);
    }

    const persona = DEMO_PERSONAS[current.personaId];
    const renewed = this.createSession(persona);
    this.session = renewed;
    this.saveSession(renewed);
    return Promise.resolve(true);
  }

  private getActiveSession(): StoredMockSession | null {
    const latest = this.loadSession() ?? this.session;
    this.session = latest;
    return latest;
  }

  private createSession(persona: DemoPersona): StoredMockSession {
    const issuedAt = Math.floor(Date.now() / 1000);
    const expiresAt = issuedAt + TOKEN_LIFETIME_SECONDS;

    const claims: KeycloakTokenClaims = {
      sub: persona.id === 'admin' ? 'f47ac10b-58cc-4372-a567-0e02b2c3d479' : '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d',
      iss: 'https://demo.keycloak.rssdev.local/realms/RssRealm',
      aud: 'angular-app',
      azp: 'angular-app',
      typ: 'Bearer',
      iat: issuedAt,
      exp: expiresAt,
      preferred_username: persona.username,
      email: persona.email,
      email_verified: true,
      given_name: persona.firstName,
      family_name: persona.lastName,
      name: `${persona.firstName} ${persona.lastName}`,
      realm_access: {
        roles: [...persona.roles],
      },
    };

    const header = {
      alg: 'RS256',
      typ: 'JWT',
      kid: 'rss-demo-key-2026',
    };

    const encodedHeader = this.toBase64Url(JSON.stringify(header));
    const encodedPayload = this.toBase64Url(JSON.stringify(claims));
    const signature = this.toBase64Url(`rss-oidc-demo-signature-${persona.id}-${issuedAt}`);
    const token = `${encodedHeader}.${encodedPayload}.${signature}`;

    return {
      personaId: persona.id,
      token,
      claims,
    };
  }

  private toBase64Url(value: string): string {
    const bytes = new TextEncoder().encode(value);
    let binary = '';
    for (const byte of bytes) {
      binary += String.fromCharCode(byte);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  private loadSession(): StoredMockSession | null {
    if (typeof window === 'undefined') {
      return null;
    }
    try {
      const raw = window.localStorage.getItem(DEMO_SESSION_KEY);
      if (!raw) {
        return null;
      }
      return JSON.parse(raw) as StoredMockSession;
    } catch {
      return null;
    }
  }

  private saveSession(session: StoredMockSession): void {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  private clearSession(): void {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      window.localStorage.removeItem(DEMO_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}
