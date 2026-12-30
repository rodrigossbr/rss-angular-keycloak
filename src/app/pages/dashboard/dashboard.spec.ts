import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { authBearerInterceptor, AuthService } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { KEYCLOAK_I18N_CONFIG } from '@core/services/i18n/keycloak-i18n.config';
import { environment } from '@env/environment';
import { provideRssI18nTranslate, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { vi } from 'vitest';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let keycloak: MockKeycloakInstance;
  let httpTesting: HttpTestingController;

  const realmBaseUrl = `${environment.keycloak.url}/realms/${environment.keycloak.realm}`;
  const userInfoUrl = `${realmBaseUrl}/protocol/openid-connect/userinfo`;
  const discoveryUrl = `${realmBaseUrl}/.well-known/openid-configuration`;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        provideMockKeycloak(keycloak),
        provideRssI18nTranslate(KEYCLOAK_I18N_CONFIG),
        provideHttpClient(withInterceptors([authBearerInterceptor])),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    await TestBed.inject(RssI18nTranslateService).setLang('pt');
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    vi.useRealTimers();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should render identity, countdown, RBAC card, token refresh, and live Keycloak OIDC calls', async () => {
    vi.useFakeTimers();
    const auth = TestBed.inject(AuthService);
    keycloak.authenticateAs('admin');
    auth.syncUser();

    const fixture = TestBed.createComponent(Dashboard);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Rodrigo da Silva Santos');
    expect(el.textContent).toContain('admin');

    vi.advanceTimersByTime(1000);
    fixture.detectChanges();

    const component = fixture.componentInstance as unknown as {
      forceRefresh: () => Promise<void>;
      testUserInfoEndpoint: () => Promise<void>;
      testOpenIdConfigEndpoint: () => Promise<void>;
    };

    await component.forceRefresh();
    fixture.detectChanges();
    expect(el.textContent).toContain('Access Token renovado com sucesso');

    const userInfoPromise = component.testUserInfoEndpoint();
    httpTesting.expectOne(userInfoUrl).flush({ preferred_username: 'admin' });
    await userInfoPromise;
    fixture.detectChanges();
    expect(el.textContent).toContain('HTTP 200');
    expect(el.textContent).toContain('Authorization: Bearer');

    const discoveryPromise = component.testOpenIdConfigEndpoint();
    httpTesting.expectOne(discoveryUrl).flush({ issuer: realmBaseUrl });
    await discoveryPromise;
    fixture.detectChanges();
    expect(el.textContent).toContain(realmBaseUrl);

    keycloak.updateToken.mockResolvedValueOnce(false);
    await component.forceRefresh();
    fixture.detectChanges();
    expect(el.textContent).toContain('ainda está válido');

    keycloak.authenticateAs('user');
    auth.syncUser();
    fixture.detectChanges();
    expect(el.textContent).toContain('Perfil sem role');

    keycloak.tokenParsed = { preferred_username: 'no-exp', realm_access: { roles: ['user'] } };
    keycloak.idTokenParsed = undefined;
    auth.syncUser();
    fixture.detectChanges();
    expect(el.textContent).toContain('00:00');

    fixture.destroy();
  });
});
