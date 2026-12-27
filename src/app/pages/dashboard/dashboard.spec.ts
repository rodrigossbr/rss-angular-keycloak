import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import {
  AUTH_PROVIDER,
  authBearerInterceptor,
  AuthService,
  mockApiInterceptor,
  MockOidcAuthAdapter,
} from '@core/auth';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        { provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter },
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
    await auth.login('admin');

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

    fixture.destroy();
  });
});
