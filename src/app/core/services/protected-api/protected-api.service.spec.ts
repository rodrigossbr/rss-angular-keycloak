import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { authBearerInterceptor } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { environment } from '@env/environment';
import { ProtectedApiService } from './protected-api.service';

describe('ProtectedApiService', () => {
  let api: ProtectedApiService;
  let httpTesting: HttpTestingController;
  let keycloak: MockKeycloakInstance;

  const realmBaseUrl = `${environment.keycloak.url}/realms/${environment.keycloak.realm}`;
  const userInfoUrl = `${realmBaseUrl}/protocol/openid-connect/userinfo`;
  const discoveryUrl = `${realmBaseUrl}/.well-known/openid-configuration`;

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
    api = TestBed.inject(ProtectedApiService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.clear();
  });

  it('should call Keycloak userinfo with Bearer token and openid-configuration without token', async () => {
    keycloak.authenticateAs('admin');

    const userInfoPromise = api.callUserInfo();
    const userInfoReq = httpTesting.expectOne(userInfoUrl);
    expect(userInfoReq.request.headers.get('Authorization')).toMatch(/^Bearer /);
    userInfoReq.flush({ sub: 'u1', preferred_username: 'admin' });
    const userInfo = await userInfoPromise;
    expect(userInfo.ok).toBe(true);
    expect(userInfo.status).toBe(200);
    expect(userInfo.bearerAttached).toBe(true);

    const discoveryPromise = api.callOpenIdConfig();
    const discoveryReq = httpTesting.expectOne(discoveryUrl);
    expect(discoveryReq.request.headers.has('Authorization')).toBe(false);
    discoveryReq.flush({ issuer: realmBaseUrl });
    const discovery = await discoveryPromise;
    expect(discovery.ok).toBe(true);
    expect(discovery.bearerAttached).toBe(false);
  });

  it('should return structured error responses on HTTP failure', async () => {
    const unauthorizedPromise = api.callUserInfo();
    const unauthorizedReq = httpTesting.expectOne(userInfoUrl);
    unauthorizedReq.flush({ error: 'invalid_token' }, { status: 401, statusText: 'Unauthorized' });
    const unauthorized = await unauthorizedPromise;
    expect(unauthorized.ok).toBe(false);
    expect(unauthorized.status).toBe(401);

    const networkPromise = api.callOpenIdConfig();
    const networkReq = httpTesting.expectOne(discoveryUrl);
    networkReq.error(new ProgressEvent('error'));
    const network = await networkPromise;
    expect(network.ok).toBe(false);
    expect(network.status).toBe(0);
  });
});
