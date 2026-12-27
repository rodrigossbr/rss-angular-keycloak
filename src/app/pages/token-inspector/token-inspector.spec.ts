import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { AUTH_PROVIDER, AuthService, MockOidcAuthAdapter } from '@core/auth';
import { TokenInspector } from './token-inspector';

describe('TokenInspector', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [TokenInspector],
      providers: [
        provideRouter([]),
        { provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should render encoded JWT segments, decoded claims, copy token, and refresh', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const auth = TestBed.inject(AuthService);
    await auth.login('admin');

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
    expect(auth.getAccessToken()).toBeTruthy();
  });
});
