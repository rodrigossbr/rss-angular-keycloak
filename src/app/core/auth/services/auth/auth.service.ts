import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, Signal } from '@angular/core';
import { StateStoreService } from '@rssbr/state-store';
import { KEYCLOAK_EVENT_SIGNAL, KeycloakEventType } from 'keycloak-angular';
import Keycloak from 'keycloak-js';
import { KeycloakTokenClaims, UserState } from '../../models/user.state';

const INTERNAL_REALM_ROLES = new Set(['offline_access', 'uma_authorization']);

@Injectable({
  providedIn: 'root',
})
export class AuthService extends StateStoreService<UserState> {
  private readonly keycloak = inject(Keycloak);
  private readonly document = inject(DOCUMENT);
  private readonly keycloakEvent = inject(KEYCLOAK_EVENT_SIGNAL, { optional: true });

  public readonly isAuthenticatedSignal = this.select((state) => state.isAuthenticated);
  public readonly roles = this.select((state) => state.roles);
  public readonly fullName = computed(() => {
    const { firstName, lastName, username } = this.state();
    const combined = [firstName, lastName].filter(Boolean).join(' ').trim();
    return combined !== '' ? combined : (username ?? 'Usuário');
  });

  public constructor() {
    super('rss-angular-keycloak', 'auth-session', {
      storage: 'local',
      ttlMs: null,
      syncTabs: true,
    });

    if (this.keycloakEvent) {
      effect(() => {
        const event = this.keycloakEvent?.();
        if (!event) {
          return;
        }

        if (
          event.type === KeycloakEventType.Ready ||
          event.type === KeycloakEventType.AuthSuccess ||
          event.type === KeycloakEventType.AuthRefreshSuccess
        ) {
          this.syncUser();
        } else if (event.type === KeycloakEventType.AuthLogout) {
          this.clearStore();
        }
      });
    }
  }

  public override initialState(): UserState {
    return {
      roles: [],
      isAuthenticated: false,
    };
  }

  public isAuthenticated(): boolean {
    if (this.keycloak.authenticated && !this.getState().isAuthenticated) {
      this.syncUser();
    }
    return this.keycloak.authenticated;
  }

  public hasRole(role: string): boolean {
    return this.roles().includes(role);
  }

  public hasAnyRole(requiredRoles: readonly string[]): boolean {
    if (requiredRoles.length === 0) {
      return true;
    }
    const userRoles = this.roles();
    return requiredRoles.some((role) => userRoles.includes(role));
  }

  public hasRoleSignal(role: string): Signal<boolean> {
    return computed(() => this.roles().includes(role));
  }

  public getAccessToken(): string | null {
    return this.keycloak.token ?? null;
  }

  public getTokenClaims(): KeycloakTokenClaims | null {
    const accessClaims = this.keycloak.tokenParsed as KeycloakTokenClaims | undefined;
    const idClaims = this.keycloak.idTokenParsed as KeycloakTokenClaims | undefined;

    if (!accessClaims && !idClaims) {
      return null;
    }

    return {
      ...idClaims,
      ...accessClaims,
    };
  }

  public syncUser(): void {
    if (!this.keycloak.authenticated) {
      this.updateState(this.initialState());
      return;
    }

    const claims = this.getTokenClaims();
    const realmRoles = this.filterAppRoles(claims?.realm_access?.roles ?? []);

    this.updateState({
      id: claims?.sub,
      username: claims?.preferred_username,
      email: claims?.email,
      firstName: claims?.given_name,
      lastName: claims?.family_name,
      roles: realmRoles,
      isAuthenticated: true,
      tokenIssuedAt: claims?.iat,
      tokenExpiresAt: claims?.exp,
    });
  }

  public async login(returnPath = '/dashboard'): Promise<void> {
    await this.keycloak.login({
      redirectUri: this.resolveAppUrl(returnPath),
    });
  }

  public async logout(): Promise<void> {
    this.clearStore();
    await this.keycloak.logout({
      redirectUri: this.resolveAppUrl('/login'),
    });
  }

  public async refreshSession(minValiditySeconds = -1): Promise<boolean> {
    if (!this.keycloak.authenticated) {
      return false;
    }
    const refreshed = await this.keycloak.updateToken(minValiditySeconds);
    if (refreshed) {
      this.syncUser();
    }
    return refreshed;
  }

  private filterAppRoles(roles: readonly string[]): string[] {
    return roles.filter(
      (role) => !INTERNAL_REALM_ROLES.has(role) && !role.startsWith('default-roles-'),
    );
  }

  private resolveAppUrl(path: string): string {
    const normalized = path.replace(/^\/+/, '');
    return new URL(normalized, this.document.baseURI).toString();
  }
}
