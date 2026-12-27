import { inject, Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { AuthProviderAdapter, KeycloakTokenClaims } from '../../models/auth-provider.model';

@Injectable()
export class KeycloakAuthAdapter implements AuthProviderAdapter {
  public readonly mode = 'keycloak' as const;
  private readonly keycloak = inject(Keycloak);

  public isAuthenticated(): boolean {
    return this.keycloak.authenticated;
  }

  public getToken(): string | null {
    return this.keycloak.token ?? null;
  }

  public getTokenClaims(): KeycloakTokenClaims | null {
    if (!this.keycloak.tokenParsed) {
      return null;
    }
    return this.keycloak.tokenParsed;
  }

  public async login(): Promise<void> {
    await this.keycloak.login({
      redirectUri: `${window.location.origin}/dashboard`,
    });
  }

  public async logout(): Promise<void> {
    await this.keycloak.logout({
      redirectUri: `${window.location.origin}/login`,
    });
  }

  public async refreshToken(minValiditySeconds = 30): Promise<boolean> {
    if (!this.keycloak.authenticated) {
      return false;
    }
    return this.keycloak.updateToken(minValiditySeconds);
  }
}
