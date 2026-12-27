import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { authBearerInterceptor, AuthService, mockApiInterceptor } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        provideMockKeycloak(keycloak),
        provideHttpClient(withInterceptors([authBearerInterceptor, mockApiInterceptor])),
      ],
    }).compileComponents();
  });

  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should render identity, countdown, RBAC card, token refresh, and protected API calls', async () => {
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
      testProfileEndpoint: () => Promise<void>;
      testAdminEndpoint: () => Promise<void>;
    };

    await component.forceRefresh();
    fixture.detectChanges();
    expect(el.textContent).toContain('Access Token renovado com sucesso');

    await component.testProfileEndpoint();
    fixture.detectChanges();
    expect(el.textContent).toContain('HTTP 200');

    await component.testAdminEndpoint();
    fixture.detectChanges();
    expect(el.textContent).toContain('granted');

    keycloak.updateToken.mockResolvedValueOnce(false);
    await component.forceRefresh();
    fixture.detectChanges();
    expect(el.textContent).toContain('ainda está válido');

    keycloak.authenticateAs('user');
    auth.syncUser();
    fixture.detectChanges();
    expect(el.textContent).toContain('Perfil sem role');

    await component.testAdminEndpoint();
    fixture.detectChanges();
    expect(el.textContent).toContain('HTTP 403');

    keycloak.tokenParsed = { preferred_username: 'no-exp', realm_access: { roles: ['user'] } };
    auth.syncUser();
    fixture.detectChanges();
    expect(el.textContent).toContain('00:00');

    fixture.destroy();
  });
});
