import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { AUTH_PROVIDER } from '../../models/auth-provider.model';
import { MockOidcAuthAdapter } from '../../adapters/mock-oidc-auth/mock-oidc-auth.adapter';
import { AuthService } from '../../services/auth/auth.service';
import { authBearerInterceptor } from './auth-bearer.interceptor';

describe('authBearerInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;
  let authService: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        { provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter },
        provideHttpClient(withInterceptors([authBearerInterceptor])),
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

    await authService.login('admin');
    const authPromise = firstValueFrom(http.get('/api/profile'));
    const authReq = httpTesting.expectOne('/api/profile');
    expect(authReq.request.headers.get('Authorization')).toMatch(/^Bearer /);
    authReq.flush({});
    await authPromise;
  });
});
