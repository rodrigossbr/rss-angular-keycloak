import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { AuthService } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { I18nService } from '@core/services/i18n/i18n.service';
import { TokenInspector } from './token-inspector';

describe('TokenInspector', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [TokenInspector],
      providers: [provideRouter([]), provideMockKeycloak(keycloak)],
    }).compileComponents();
    TestBed.inject(I18nService).setLang('pt');
  });

  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should render encoded JWT segments, decoded claims, copy token, and refresh', async () => {
    vi.useFakeTimers();
    const writeText = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const auth = TestBed.inject(AuthService);
    keycloak.authenticateAs('admin');
    auth.syncUser();

    const fixture = TestBed.createComponent(TokenInspector);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Inspetor de Token JWT');
    expect(el.textContent).toContain('admin@rssdev.com.br');

    const component = fixture.componentInstance as unknown as {
      copyToken: () => Promise<void>;
      refreshToken: () => Promise<void>;
    };

    await component.copyToken();
    fixture.detectChanges();
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(el.textContent).toContain('Token Copiado!');

    await vi.advanceTimersByTimeAsync(2000);
    fixture.detectChanges();
    expect(el.textContent).toContain('Copiar JWT');

    await component.copyToken();
    await component.refreshToken();
    expect(keycloak.updateToken).toHaveBeenCalledWith(-1);

    Object.defineProperty(navigator, 'clipboard', {
      value: undefined,
      configurable: true,
    });
    await component.copyToken();
    expect(el.textContent).toContain('Copiar JWT');
  });
});
