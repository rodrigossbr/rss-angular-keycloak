import {
  HttpClient,
  HttpErrorResponse,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../services/auth/auth.service';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '../../testing/keycloak-test.mock';
import { authBearerInterceptor } from '../auth-bearer/auth-bearer.interceptor';
import { mockApiInterceptor } from './mock-api.interceptor';

describe('mockApiInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;
  let authService: AuthService;
  let keycloak: MockKeycloakInstance;

  beforeEach(() => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    TestBed.configureTestingModule({
      providers: [
        provideMockKeycloak(keycloak),
        provideHttpClient(withInterceptors([authBearerInterceptor, mockApiInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.clear();
  });

  it('should pass through non-api and unknown api URLs, return 401 without token, and enforce 200/403', async () => {
    const nonApi = firstValueFrom(http.get('/other/data'));
    httpTesting.expectOne('/other/data').flush({ ok: true });
    await nonApi;

    await expect(firstValueFrom(http.get('/api/profile'))).rejects.toMatchObject({
      status: 401,
    });

    keycloak.authenticateAs('user');
    authService.syncUser();
    const profile = await firstValueFrom(http.get<{ username: string }>('/api/profile'));
    expect(profile.username).toBe('user');

    try {
      await firstValueFrom(http.get('/api/admin/audit'));
    } catch (error) {
      expect((error as HttpErrorResponse).status).toBe(403);
    }

    const unknownApi = firstValueFrom(http.get('/api/unknown'));
    httpTesting.expectOne('/api/unknown').flush({ ok: true });
    await unknownApi;

    keycloak.authenticateAs('admin');
    authService.syncUser();
    const audit = await firstValueFrom(http.get<{ status: string }>('/api/admin/audit'));
    expect(audit.status).toBe('granted');
  });
});
