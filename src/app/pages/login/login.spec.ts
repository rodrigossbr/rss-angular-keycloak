import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
import { KEYCLOAK_I18N_CONFIG } from '@core/services/i18n/keycloak-i18n.config';
import { provideRssI18nTranslate, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { Login } from './login';

describe('Login', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [Login],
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

  it('should redirect to Keycloak login, toggle language, and display error banner on connection failure', async () => {
    const fixture = TestBed.createComponent(Login);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('RSS Angular Keycloak');
    expect(el.textContent).toContain('RssRealm');

    const langBtn = el.querySelector<HTMLButtonElement>('.lang-btn');
    langBtn?.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('Sign in with Keycloak');

    langBtn?.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('Login com Keycloak');

    const submitBtn = el.querySelector<HTMLButtonElement>('.login-submit');
    submitBtn?.click();
    await fixture.whenStable();
    expect(keycloak.login).toHaveBeenCalledTimes(1);

    keycloak.login.mockRejectedValueOnce(new Error('Keycloak offline'));
    const component = fixture.componentInstance as unknown as {
      login: () => Promise<void>;
    };
    await component.login();
    fixture.detectChanges();
    expect(el.textContent).toContain('Não foi possível redirecionar para o Keycloak');
  });
});
