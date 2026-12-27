import packageJson from '../../package.json';

export interface AppEnvironment {
  readonly production: boolean;
  readonly keycloak: {
    readonly url: string;
    readonly realm: string;
    readonly clientId: string;
  };
  readonly version: string;
}

export const environment: AppEnvironment = {
  production: false,
  keycloak: {
    url: 'http://localhost:8080',
    realm: 'RssRealm',
    clientId: 'angular-app',
  },
  version: packageJson.version,
};
