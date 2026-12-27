import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '../../testing/keycloak-test.mock';
import { authBearerInterceptor } from './auth-bearer.interceptor';

describe('authBearerInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;
  let keycloak: MockKeycloakInstance;

  beforeEach(() => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    TestBed.configureTestingModule({
      providers: [
        provideMockKeycloak(keycloak),
        provideHttpClient(withInterceptors([authBearerInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.clear();
  });

  it('should attach Bearer header only to /api requests when authenticated', async () => {
    const publicPromise = firstValueFrom(http.get('/assets/info.json'));
    const publicReq = httpTesting.expectOne('/assets/info.json');
    expect(publicReq.request.headers.has('Authorization')).toBe(false);
    publicReq.flush({});
    await publicPromise;

    const unauthPromise = firstValueFrom(http.get('/api/profile'));
    const unauthReq = httpTesting.expectOne('/api/profile');
    expect(unauthReq.request.headers.has('Authorization')).toBe(false);
    unauthReq.flush({});
    await unauthPromise;

    keycloak.authenticateAs('admin');
    const authPromise = firstValueFrom(http.get('/api/profile'));
    const authReq = httpTesting.expectOne('/api/profile');
    expect(authReq.request.headers.get('Authorization')).toMatch(/^Bearer /);
    authReq.flush({});
    await authPromise;
  });
});
