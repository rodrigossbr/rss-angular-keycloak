import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { authBearerInterceptor, AuthService } from '@core/auth';
import { KEYCLOAK_I18N_CONFIG } from '@core/services/i18n/keycloak-i18n.config';
import { environment } from '@env/environment';
import { provideRssI18nTranslate, RssI18nTranslateService } from '@rssbr/i18n-translate';
import {
  AutoRefreshTokenService,
  provideKeycloak,
  UserActivityService,
  withAutoRefreshToken,
} from 'keycloak-angular';
import { routes } from './app.routes';

const silentCheckSsoUri =
  typeof document !== 'undefined'
    ? new URL('silent-check-sso.html', document.baseURI).toString()
    : `${window.location.origin}/silent-check-sso.html`;

export const appConfig: ApplicationConfig = {
  providers: [
    AutoRefreshTokenService,
    UserActivityService,
    provideKeycloak({
      config: environment.keycloak,
      initOptions: {
        onLoad: 'check-sso',
        pkceMethod: 'S256',
        checkLoginIframe: false,
        silentCheckSsoRedirectUri: silentCheckSsoUri,
        messageReceiveTimeout: 25000,
        responseMode: 'query',
        flow: 'standard',
      },
      features: [withAutoRefreshToken()],
    }),
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([authBearerInterceptor])),
    provideRouter(routes),
    provideRssI18nTranslate(KEYCLOAK_I18N_CONFIG),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAppInitializer(() => inject(RssI18nTranslateService).init()),
    provideAppInitializer(() => {
      inject(AuthService).syncUser();
    }),
  ],
};
