# Changelog
Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2026-12-27
### Adicionado
- **Arquitetura OIDC Plugável (`AUTH_PROVIDER`):** suporte nativo ao **Keycloak 26** (`KeycloakAuthAdapter`, Authorization Code Flow + PKCE `S256` + Silent SSO) e **Modo Demo OIDC** (`MockOidcAuthAdapter`) para demonstração interativa no GitHub Pages sem dependência de servidor externo.
- **RBAC completo:** `roleGuard` (com redirecionamento para `/forbidden` HTTP 403), diretiva reativa `*appHasRole`, página **Console Admin (`/admin`)** e página **Acesso Negado (`/forbidden`)**.
- **HTTP Bearer Interceptor & Simulador de API:** `authBearerInterceptor` anexando `Authorization: Bearer <token>` automaticamente em requisições `/api/*`, com simulador interativo de `GET /api/profile` (200) e `GET /api/admin/audit` (200 para `admin`, 403 para `user`, 401 sem token).
- **Inspetor de Token JWT (`/tokens`):** visualização colorida dos segmentos Base64URL (Header, Payload, Signature), claims decodificados, cópia com 1 clique e renovação de token.
- **Dashboard de Sessão (`/dashboard`):** identidade formatada (`TitleCaseCustomPipe`), contagem regressiva ao vivo de expiração do Access Token, botão de Force Refresh e snapshot reativo em tempo real do `@rssbr/state-store`.
- **Identidade Visual RSS Dev:** paleta Cobalto → Ciano → Esmeralda, alternância de tema Escuro/Claro persistida entre abas (`ThemeService` com `@rssbr/state-store`), logo SVG dedicado (`public/img/logo-keycloak.svg`) e favicon vetorial.
- **Qualidade & CI/CD:** ESLint strict (`typescript-eslint` + `angular-eslint`), suíte completa de testes unitários com Vitest + V8 coverage, workflows `.github/workflows/ci.yml` e `.github/workflows/deploy-demo.yml` (GitHub Pages), `LICENSE` (MIT) e documentação bilíngue (EN / PT-BR).

### Alterado
- Atualizado `@rssbr/state-store` de `0.0.2` (feed privado) para `^2.0.2` (registro público `registry.npmjs.org`) com `storage: 'local'` e `syncTabs: true`.
- Atualizado `keycloak/docker-compose.yml` para **Keycloak 26.0.0** e `keycloak/realm-export.json` com roles de realm (`admin`, `user`), PKCE `S256` e duas contas prontas (`admin`/`123456` e `user`/`123456`).
- Removido o `timer(500)` artificial do `provideAppInitializer`, eliminados usos de `any`, habilitado lazy loading em todas as rotas e `ChangeDetectionStrategy.OnPush` em todos os componentes.
