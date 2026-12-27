import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { environment } from '@env/environment';
import {
  AutoRefreshTokenService,
  provideKeycloak,
  UserActivityService,
  withAutoRefreshToken,
} from 'keycloak-angular';
import { authBearerInterceptor, AuthService, mockApiInterceptor } from '@core/auth';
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
    provideHttpClient(withInterceptors([authBearerInterceptor, mockApiInterceptor])),
    provideRouter(routes),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAppInitializer(() => {
      inject(AuthService).syncUser();
    }),
  ],
};
