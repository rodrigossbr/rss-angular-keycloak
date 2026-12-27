import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { MockOidcAuthAdapter } from './mock-oidc-auth.adapter';

describe('MockOidcAuthAdapter', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [MockOidcAuthAdapter],
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('should handle login, JWT generation, refresh, persistence, and logout', async () => {
    const adapter = TestBed.inject(MockOidcAuthAdapter);

    expect(adapter.mode).toBe('demo');
    expect(adapter.isAuthenticated()).toBe(false);
    expect(adapter.getToken()).toBeNull();
    expect(adapter.getTokenClaims()).toBeNull();
    expect(await adapter.refreshToken()).toBe(false);

    await adapter.login('admin');
    expect(adapter.isAuthenticated()).toBe(true);
    expect(adapter.getToken()?.split('.')).toHaveLength(3);
    expect(adapter.getTokenClaims()?.realm_access?.roles).toEqual(['admin', 'user']);

    expect(await adapter.refreshToken()).toBe(true);

    await adapter.login('user');
    expect(adapter.getTokenClaims()?.realm_access?.roles).toEqual(['user']);

    await adapter.logout();
    expect(adapter.isAuthenticated()).toBe(false);
  });

  it('should recover gracefully from corrupted or throwing localStorage', async () => {
    localStorage.setItem('rss-angular-keycloak:demo-oidc-session', '{invalid-json');
    const adapter = TestBed.inject(MockOidcAuthAdapter);
    expect(adapter.isAuthenticated()).toBe(false);

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceeded');
    });
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('Denied');
    });

    await adapter.login();
    expect(adapter.isAuthenticated()).toBe(true);
    await adapter.logout();
    expect(adapter.isAuthenticated()).toBe(false);
  });
});
