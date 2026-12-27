import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  ApplicationConfig,
  EnvironmentProviders,
  inject,
  Provider,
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
import {
  AUTH_PROVIDER,
  authBearerInterceptor,
  AuthService,
  KeycloakAuthAdapter,
  mockApiInterceptor,
  MockOidcAuthAdapter,
} from '@core/auth';
import { routes } from './app.routes';

const authProviders: (Provider | EnvironmentProviders)[] = environment.demoMode
  ? [{ provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter }]
  : [
      AutoRefreshTokenService,
      UserActivityService,
      provideKeycloak({
        config: environment.keycloak,
        initOptions: {
          onLoad: 'check-sso',
          pkceMethod: 'S256',
          checkLoginIframe: false,
          silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
          responseMode: 'query',
          flow: 'standard',
        },
        features: [withAutoRefreshToken()],
      }),
      { provide: AUTH_PROVIDER, useClass: KeycloakAuthAdapter },
    ];

export const appConfig: ApplicationConfig = {
  providers: [
    ...authProviders,
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([authBearerInterceptor, mockApiInterceptor])),
    provideRouter(routes),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAppInitializer(() => {
      inject(AuthService).syncUser();
    }),
  ],
};
