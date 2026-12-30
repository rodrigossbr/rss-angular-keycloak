import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { KEYCLOAK_I18N_CONFIG } from '@core/services/i18n/keycloak-i18n.config';
import { provideRssI18nTranslate, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { AppShell } from './app-shell';

describe('AppShell', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [AppShell],
      providers: [
        provideRouter([]),
        provideMockKeycloak(keycloak),
        provideRssI18nTranslate(KEYCLOAK_I18N_CONFIG),
      ],
    }).compileComponents();
    await TestBed.inject(RssI18nTranslateService).setLang('pt');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render navigation, toggle theme & language, and trigger Keycloak logout', async () => {
    const auth = TestBed.inject(AuthService);
    keycloak.authenticateAs('admin');
    auth.syncUser();

    const fixture = TestBed.createComponent(AppShell);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Rodrigo da Silva Santos');
    expect(el.textContent).toContain('Keycloak');
    expect(el.textContent).toContain('Token JWT');

    const langBtn = el.querySelector<HTMLButtonElement>('.lang-btn');
    langBtn?.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('JWT Token');

    langBtn?.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('Token JWT');

    const themeBtn = el.querySelector<HTMLButtonElement>('.icon-btn');
    themeBtn?.click();
    fixture.detectChanges();
    expect(document.documentElement.classList.contains('light-theme')).toBe(true);

    const component = fixture.componentInstance as unknown as {
      logout: () => Promise<void>;
    };
    await component.logout();
    expect(keycloak.logout).toHaveBeenCalledTimes(1);
  });
});
