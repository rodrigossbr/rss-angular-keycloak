import { TestBed } from '@angular/core/testing';
import { AUTH_PROVIDER } from '../../models/auth-provider.model';
import { MockOidcAuthAdapter } from '../../adapters/mock-oidc-auth/mock-oidc-auth.adapter';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [{ provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter }],
    });
    service = TestBed.inject(AuthService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should manage OIDC session state, roles, refresh, and logout via @rssbr/state-store', async () => {
    expect(service.authMode).toBe('demo');
    expect(service.isDemoMode).toBe(true);
    expect(service.isAuthenticated()).toBe(false);
    expect(service.fullName()).toBe('Usuário');
    expect(service.hasAnyRole([])).toBe(true);

    service.syncUser();
    expect(service.isAuthenticatedSignal()).toBe(false);
    expect(await service.refreshSession()).toBe(false);

    await service.login('admin');
    expect(service.isAuthenticated()).toBe(true);
    expect(service.isAuthenticatedSignal()).toBe(true);
    expect(service.hasRole('admin')).toBe(true);
    expect(service.hasAnyRole(['admin'])).toBe(true);
    expect(service.hasRoleSignal('admin')()).toBe(true);
    expect(service.fullName()).toBe('rodrigo da silva santos');
    expect(service.getAccessToken()).toBeTruthy();
    expect(service.getTokenClaims()?.preferred_username).toBe('admin');

    expect(await service.refreshSession()).toBe(true);

    await service.logout();
    expect(service.isAuthenticated()).toBe(false);
    expect(service.roles()).toEqual([]);
  });
});
