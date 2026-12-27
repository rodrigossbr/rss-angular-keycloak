import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { throwError } from 'rxjs';
import { vi } from 'vitest';
import { authBearerInterceptor, AuthService, mockApiInterceptor } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { ProtectedApiService } from './protected-api.service';

describe('ProtectedApiService', () => {
  let api: ProtectedApiService;
  let auth: AuthService;
  let http: HttpClient;
  let keycloak: MockKeycloakInstance;

  beforeEach(() => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    TestBed.configureTestingModule({
      providers: [
        provideMockKeycloak(keycloak),
        provideHttpClient(withInterceptors([authBearerInterceptor, mockApiInterceptor])),
      ],
    });
    api = TestBed.inject(ProtectedApiService);
    auth = TestBed.inject(AuthService);
    http = TestBed.inject(HttpClient);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('should return structured 401, 200, 403, and unexpected 500 responses', async () => {
    const unauth = await api.callProfile();
    expect(unauth.ok).toBe(false);
    expect(unauth.status).toBe(401);

    keycloak.authenticateAs('user');
    auth.syncUser();
    const profile = await api.callProfile();
    expect(profile.ok).toBe(true);
    expect(profile.status).toBe(200);
    expect(profile.authorizationHeader).toMatch(/^Bearer /);

    const forbidden = await api.callAdminAudit();
    expect(forbidden.ok).toBe(false);
    expect(forbidden.status).toBe(403);

    keycloak.authenticateAs('admin');
    auth.syncUser();
    const allowed = await api.callAdminAudit();
    expect(allowed.ok).toBe(true);
    expect(allowed.status).toBe(200);

    vi.spyOn(http, 'get').mockReturnValueOnce(throwError(() => new Error('Network down')));
    const fallback = await api.callProfile();
    expect(fallback.ok).toBe(false);
    expect(fallback.status).toBe(500);
    expect(fallback.authorizationHeader).toBeNull();
  });
});
