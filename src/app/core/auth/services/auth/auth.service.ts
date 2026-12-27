import { computed, inject, Injectable, Signal } from '@angular/core';
import { StateStoreService } from '@rssbr/state-store';
import {
  AUTH_PROVIDER,
  AuthMode,
  DemoPersonaId,
  KeycloakTokenClaims,
} from '../../models/auth-provider.model';
import { UserState } from '../../models/user.state';

@Injectable({
  providedIn: 'root',
})
export class AuthService extends StateStoreService<UserState> {
  private readonly provider = inject(AUTH_PROVIDER);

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
  }

  public get authMode(): AuthMode {
    return this.provider.mode;
  }

  public get isDemoMode(): boolean {
    return this.provider.mode === 'demo';
  }

  public override initialState(): UserState {
    return {
      roles: [],
      isAuthenticated: false,
      authMode: this.provider.mode,
    };
  }

  public isAuthenticated(): boolean {
    return this.provider.isAuthenticated();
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
    return this.provider.getToken();
  }

  public getTokenClaims(): KeycloakTokenClaims | null {
    return this.provider.getTokenClaims();
  }

  public syncUser(): void {
    if (!this.provider.isAuthenticated()) {
      this.updateState(this.initialState());
      return;
    }

    const claims = this.provider.getTokenClaims();
    const realmRoles = claims?.realm_access?.roles ?? [];

    this.updateState({
      id: claims?.sub,
      username: claims?.preferred_username,
      email: claims?.email,
      firstName: claims?.given_name,
      lastName: claims?.family_name,
      roles: [...realmRoles],
      isAuthenticated: true,
      authMode: this.provider.mode,
      tokenIssuedAt: claims?.iat,
      tokenExpiresAt: claims?.exp,
    });
  }

  public async login(personaId?: DemoPersonaId): Promise<void> {
    await this.provider.login(personaId);
    this.syncUser();
  }

  public async logout(): Promise<void> {
    await this.provider.logout();
    this.clearStore();
  }

  public async refreshSession(minValiditySeconds = -1): Promise<boolean> {
    const refreshed = await this.provider.refreshToken(minValiditySeconds);
    if (refreshed) {
      this.syncUser();
    }
    return refreshed;
  }
}
