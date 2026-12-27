import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import {
  AUTH_PROVIDER,
  authBearerInterceptor,
  AuthService,
  mockApiInterceptor,
  MockOidcAuthAdapter,
} from '@core/auth';
import { ProtectedApiService } from './protected-api.service';

describe('ProtectedApiService', () => {
  let api: ProtectedApiService;
  let auth: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        { provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter },
        provideHttpClient(withInterceptors([authBearerInterceptor, mockApiInterceptor])),
      ],
    });
    api = TestBed.inject(ProtectedApiService);
    auth = TestBed.inject(AuthService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should return structured 401, 200, and 403 responses with echoed Bearer header', async () => {
    const unauth = await api.callProfile();
    expect(unauth.ok).toBe(false);
    expect(unauth.status).toBe(401);

    await auth.login('user');
    const profile = await api.callProfile();
    expect(profile.ok).toBe(true);
    expect(profile.status).toBe(200);
    expect(profile.authorizationHeader).toMatch(/^Bearer /);

    const forbidden = await api.callAdminAudit();
    expect(forbidden.ok).toBe(false);
    expect(forbidden.status).toBe(403);

    await auth.login('admin');
    const allowed = await api.callAdminAudit();
    expect(allowed.ok).toBe(true);
    expect(allowed.status).toBe(200);
  });
});
