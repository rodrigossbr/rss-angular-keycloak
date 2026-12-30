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
import { Forbidden } from './forbidden';

describe('Forbidden', () => {
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [Forbidden],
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

  it('should display HTTP 403 roles info and allow switching account via Keycloak logout', async () => {
    const auth = TestBed.inject(AuthService);
    keycloak.authenticateAs('user');
    auth.syncUser();

    const fixture = TestBed.createComponent(Forbidden);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('HTTP 403');
    expect(el.textContent).toContain('admin');

    const switchBtn = el.querySelector<HTMLButtonElement>('button.rss-btn-primary');
    switchBtn?.click();
    await fixture.whenStable();

    expect(keycloak.logout).toHaveBeenCalledTimes(1);
  });
});
