import packageJson from '../../package.json';

export interface AppEnvironment {
  readonly production: boolean;
  readonly demoMode: boolean;
  readonly apiBaseUrl: string;
  readonly keycloak: {
    readonly url: string;
    readonly realm: string;
    readonly clientId: string;
  };
  readonly version: string;
}

export const environment: AppEnvironment = {
  production: false,
  demoMode: false,
  apiBaseUrl: '/api',
  keycloak: {
    url: 'http://localhost:8080',
    realm: 'RssRealm',
    clientId: 'angular-app',
  },
  version: packageJson.version,
};
