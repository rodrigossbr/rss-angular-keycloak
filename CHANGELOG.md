# Changelog
Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2026-12-27
### Adicionado
- **Keycloak 26 no Google Cloud Run (Free Tier):** imagem multi-stage otimizada (`keycloak/Dockerfile` com `kc.sh build`, `db=dev-mem` e `realm-export.json` embutido), manifesto Knative (`keycloak/infra/cloud-run-service.yaml`) e workflow `.github/workflows/deploy-keycloak.yml` com Workload Identity Federation, permitindo que a demo no GitHub Pages autentique diretamente na página real do Keycloak.
- **RBAC completo:** `roleGuard` (com redirecionamento para `/forbidden` HTTP 403), diretiva reativa `*appHasRole`, página **Console Admin (`/admin`)** e página **Acesso Negado (`/forbidden`)**.
- **HTTP Bearer Interceptor & Simulador de API:** `authBearerInterceptor` anexando `Authorization: Bearer <token>` automaticamente em requisições `/api/*`, com testes de `GET /api/profile` (200) e `GET /api/admin/audit` (200 para `admin`, 403 para `user`, 401 sem token).
- **Inspetor de Token JWT (`/tokens`):** visualização colorida dos segmentos Base64URL (Header, Payload, Signature), claims decodificados do Keycloak, cópia com 1 clique e renovação de token (`updateToken`).
- **Dashboard de Sessão (`/dashboard`):** identidade formatada (`TitleCaseCustomPipe`), contagem regressiva ao vivo de expiração do Access Token, botão de Force Refresh e snapshot reativo em tempo real do `@rssbr/state-store`.
- **Identidade Visual RSS Dev:** paleta Cobalto → Ciano → Esmeralda, alternância de tema Escuro/Claro persistida entre abas (`ThemeService` com `@rssbr/state-store`), logo SVG dedicado (`public/img/logo-keycloak.svg`) e favicon vetorial.
- **Qualidade & CI/CD:** ESLint strict (`typescript-eslint` + `angular-eslint`), suíte completa de testes unitários com Vitest + V8 coverage, workflows `.github/workflows/ci.yml`, `.github/workflows/deploy-keycloak.yml` e `.github/workflows/deploy-demo.yml` (GitHub Pages), `LICENSE` (MIT) e documentação bilíngue (EN / PT-BR).

### Alterado
- Atualizado `@rssbr/state-store` de `0.0.2` (feed privado) para `^2.0.2` (registro público `registry.npmjs.org`) com `storage: 'local'` e `syncTabs: true`.
- Atualizado `keycloak/docker-compose.yml` para **Keycloak 26.0.0** com `healthcheck` (`/health/ready`) + `--wait` no `prestart`, e `keycloak/realm-export.json` com roles de realm (`admin`, `user`), PKCE `S256`, redirect URIs locais + GitHub Pages e duas contas prontas (`admin`/`123456` e `user`/`123456`).
- Removido o `timer(500)` artificial do `provideAppInitializer`, eliminados usos de `any`, habilitado lazy loading em todas as rotas, `document.baseURI` nos redirects OIDC e `ChangeDetectionStrategy.OnPush` em todos os componentes.
