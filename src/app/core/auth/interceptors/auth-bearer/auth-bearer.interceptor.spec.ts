import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '@env/environment';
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

  const userInfoUrl = `${environment.keycloak.url}/realms/${environment.keycloak.realm}/protocol/openid-connect/userinfo`;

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

  it('should attach Bearer header only to Keycloak userinfo requests when authenticated', async () => {
    const publicPromise = firstValueFrom(http.get('/assets/info.json'));
    const publicReq = httpTesting.expectOne('/assets/info.json');
    expect(publicReq.request.headers.has('Authorization')).toBe(false);
    publicReq.flush({});
    await publicPromise;

    const unauthPromise = firstValueFrom(http.get(userInfoUrl));
    const unauthReq = httpTesting.expectOne(userInfoUrl);
    expect(unauthReq.request.headers.has('Authorization')).toBe(false);
    unauthReq.flush({});
    await unauthPromise;

    keycloak.authenticateAs('admin');
    const authPromise = firstValueFrom(http.get(userInfoUrl));
    const authReq = httpTesting.expectOne(userInfoUrl);
    expect(authReq.request.headers.get('Authorization')).toMatch(/^Bearer /);
    authReq.flush({});
    await authPromise;
  });
});
