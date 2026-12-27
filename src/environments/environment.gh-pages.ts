import { AppEnvironment, environment as environmentDefault } from './environment.default';

export const environment: AppEnvironment = {
  ...environmentDefault,
  production: true,
  keycloak: {
    // Atualizada automaticamente pelo workflow deploy-demo.yml via variable KEYCLOAK_URL
    // ou substitua aqui pela URL pública do seu Keycloak 26 no Google Cloud Run
    url: 'https://rss-angular-keycloak-iam.us-central1.run.app',
    realm: 'RssRealm',
    clientId: 'angular-app',
  },
};
