import { TestBed } from '@angular/core/testing';
import {
  provideRssI18nTranslate,
  RssI18nTranslateService,
  RssI18nTranslateUtils,
} from '@rssbr/i18n-translate';
import KeycloakEnDictionary from './en.i18n';
import { KEYCLOAK_I18N_CONFIG } from './keycloak-i18n.config';
import KeycloakPtDictionary from './pt.i18n';

describe('Keycloak i18n (@rssbr/i18n-translate)', () => {
  const originalHref = window.location.href;

  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', originalHref);
  });

  it('should keep PT and EN dictionaries 100% in sync (keys & placeholders)', () => {
    expect(() => {
      RssI18nTranslateUtils.assertIntegrity(
        { pt: KeycloakPtDictionary, en: KeycloakEnDictionary },
        'pt',
      );
    }).not.toThrow();
  });

  it('should toggle between PT and EN, interpolate placeholders, and update <html lang>', async () => {
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(KEYCLOAK_I18N_CONFIG)],
    });

    const service = TestBed.inject(RssI18nTranslateService);
    await service.setLang('pt');
    TestBed.tick();

    expect(service.lang()).toBe('pt');
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(service.t('login.loginBtn')).toContain('Keycloak');
    expect(service.t('login.error', { url: 'https://auth.example.com' })).toContain(
      'https://auth.example.com',
    );

    await service.toggleLang();
    TestBed.tick();

    expect(service.lang()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(service.t('dashboard.title')).toBe('OIDC Session Dashboard');
  });

  it('should prioritize ?lang=en over persisted PT preference and sync URL on toggle', async () => {
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(KEYCLOAK_I18N_CONFIG)],
    });
    const first = TestBed.inject(RssI18nTranslateService);
    await first.setLang('pt');
    TestBed.resetTestingModule();

    window.history.replaceState(null, '', '/?lang=en');
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(KEYCLOAK_I18N_CONFIG)],
    });
    const second = TestBed.inject(RssI18nTranslateService);
    await second.init();
    TestBed.tick();

    expect(second.lang()).toBe('en');
    await second.toggleLang();
    expect(second.lang()).toBe('pt');
    expect(window.location.search).toBe('?lang=pt');
  });

  it('should prioritize ?lang=pt-BR over persisted EN preference and ignore invalid values', async () => {
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(KEYCLOAK_I18N_CONFIG)],
    });
    const first = TestBed.inject(RssI18nTranslateService);
    await first.setLang('en');
    TestBed.resetTestingModule();

    window.history.replaceState(null, '', '/?lang=pt-BR');
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(KEYCLOAK_I18N_CONFIG)],
    });
    const second = TestBed.inject(RssI18nTranslateService);
    await second.init();
    expect(second.lang()).toBe('pt');

    TestBed.resetTestingModule();
    window.history.replaceState(null, '', '/?lang=es');
    TestBed.configureTestingModule({
      providers: [provideRssI18nTranslate(KEYCLOAK_I18N_CONFIG)],
    });
    const third = TestBed.inject(RssI18nTranslateService);
    await third.init();
    expect(third.lang()).toBe('pt');
  });
});
