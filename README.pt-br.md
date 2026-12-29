<div align="center">
  <img src="./public/img/logo-with-name.svg" alt="RSS Angular Keycloak" width="240" />
  <h1>RSS Angular Keycloak</h1>
  <p><strong>Demonstração prática de integração entre Angular 21 e Keycloak 26 — OAuth2 / OIDC real (PKCE S256), Silent SSO, RBAC, Bearer Interceptor e estado reativo com <code>@rssbr/state-store</code></strong></p>

  <p><a href="./README.md">Read in English</a></p>

  [![Demo ao Vivo](https://img.shields.io/badge/Demo%20ao%20Vivo-GitHub%20Pages-0284c7?style=flat-square&logo=githubpages&logoColor=white)](https://rodrigossbr.github.io/rss-angular-keycloak/?lang=pt)
  [![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev/)
  [![Keycloak](https://img.shields.io/badge/Keycloak-26-000000?style=flat-square&logo=keycloak&logoColor=white)](https://www.keycloak.org/)
  [![Cloud Run](https://img.shields.io/badge/Google%20Cloud%20Run-Free%20Tier-4285F4?style=flat-square&logo=googlecloud&logoColor=white)](https://cloud.google.com/run)
  [![@rssbr/state-store](https://img.shields.io/badge/npm-@rssbr/state--store-cb3837?style=flat-square&logo=npm)](https://www.npmjs.com/package/@rssbr/state-store)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9%20Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-yellow.svg?style=flat-square)](./LICENSE)
</div>

---

> [!IMPORTANT]
> **Sobre este projeto:** Este repositório é uma **demonstração prática e arquitetura de referência da integração entre Angular e Keycloak** (OAuth2 / OpenID Connect). Tanto no ambiente local (Docker) quanto na [Demo ao Vivo no GitHub Pages](https://rodrigossbr.github.io/rss-angular-keycloak/?lang=pt), a aplicação autentica contra um **servidor Keycloak 26 real** (hospedado no Google Cloud Run), abrindo a página oficial de login do Keycloak e emitindo JWTs reais assinados em RS256.

---

## 🔗 Como Funciona a Integração Angular ↔ Keycloak

O projeto demonstra de ponta a ponta o ciclo completo de autenticação e autorização corporativa entre uma SPA (**Angular 21**) e um servidor de identidade IAM (**Keycloak 26**):

```mermaid
sequenceDiagram
  autonumber
  actor User as Navegador / Usuário
  participant App as App Angular 21
  participant Store as @rssbr/state-store
  participant KC as Keycloak 26 (RssRealm)

  User->>App: Acessa /dashboard
  App->>KC: Checagem Silent SSO (check-sso + PKCE S256)
  KC-->>App: Não autenticado
  App-->>User: Redireciona para /login
  User->>App: Clica em "Login com Keycloak (OIDC)"
  App->>KC: Authorization Code + desafio PKCE (S256)
  User->>KC: Informa usuário e senha na tela do Keycloak
  KC-->>App: Redireciona para /dashboard?code=...
  App->>KC: Troca code + PKCE verifier pelos tokens JWT
  KC-->>App: Access Token + ID Token + Refresh Token (RS256)
  App->>Store: KEYCLOAK_EVENT_SIGNAL (Ready) -> syncUser()
  App->>KC: GET /protocol/openid-connect/userinfo (Authorization: Bearer <jwt>)
  KC-->>App: 200 OK (claims OIDC validados pelo Keycloak)
```

### Pilares da Integração Demonstrados

1. **Bootstrap OIDC & Eventos Reativos (`provideKeycloak` + `KEYCLOAK_EVENT_SIGNAL`):**
   - Configurado em `src/app/app.config.ts` com `keycloak-angular` v21 utilizando `Authorization Code Flow + PKCE (S256)`, `check-sso`, `silentCheckSsoRedirectUri` compatível com subpath (`document.baseURI`) e `withAutoRefreshToken()`.
   - O `AuthService` escuta reativamente o `KEYCLOAK_EVENT_SIGNAL` (`Ready`, `AuthSuccess`, `AuthRefreshSuccess`, `AuthLogout`), mantendo a sessão sincronizada automaticamente no login inicial, nas renovações silenciosas de token e no logout.
2. **Extração de Claims JWT & Estado entre Abas ([`@rssbr/state-store`](https://www.npmjs.com/package/@rssbr/state-store)):**
   - Os dados de identidade (`sub`, `preferred_username`, `email`, `given_name`, `family_name`, `realm_access.roles`, `iat`, `exp`) são extraídos diretamente dos tokens decodificados do Keycloak (`idTokenParsed` + `tokenParsed`) — sem chamadas redundantes — e mantidos como Signals reativos em `localStorage` com `syncTabs: true`.
3. **Controle de Acesso por Roles (RBAC) em Rotas e Templates:**
   - **`authGuard` / `redirectGuard`:** Protegem rotas privadas e evitam acesso à tela `/login` quando a sessão já está ativa.
   - **`roleGuard`:** Valida `route.data['roles']` contra as roles do realm no Keycloak (`admin`, `user`) e redireciona perfis sem permissão para `/forbidden` (**HTTP 403**).
   - **Diretiva `*appHasRole`:** Diretiva estrutural baseada em Signals que exibe ou oculta blocos de interface conforme as roles do usuário no Keycloak.
4. **HTTP Bearer Interceptor Funcional (`authBearerInterceptor`):**
   - Injeta automaticamente o header `Authorization: Bearer <access_token>` nas chamadas protegidas — demonstrado ao vivo no Dashboard consultando o endpoint real `/protocol/openid-connect/userinfo` do Keycloak e o OIDC Discovery (`/.well-known/openid-configuration`).
5. **Inspetor de JWT & Ciclo de Vida da Sessão:**
   - Tela `/tokens` destacando Header, Payload e Signature em Base64URL, claims decodificados, contagem regressiva de expiração do Access Token e botão de **Renovar Token** (`keycloak.updateToken(-1)`).

---

## ✨ Destaques Técnicos

- **100% Keycloak 26 Real:** Zero mocks de autenticação em produção — tela oficial do Keycloak tanto localmente (Docker) quanto online (Google Cloud Run Free Tier + GitHub Pages).
- **Angular 21 Moderno:** Rotas lazy-loaded standalone, `ChangeDetectionStrategy.OnPush`, Signals, `NgOptimizedImage`, TypeScript strict (sem `any`) e tema Escuro/Claro sincronizado entre abas.
- **Qualidade & CI/CD:** ESLint strict (`typescript-eslint` + `angular-eslint`), Prettier, testes Vitest com cobertura V8 (~99% linhas / 100% nos arquivos `.ts`) e esteiras automatizadas no GitHub Actions.

---

## 🚀 Como Executar Localmente (Docker + Keycloak 26)

Pré-requisitos: **Docker & Docker Compose**, **Node.js 20+**.

```bash
npm install
npm start
```

O script `prestart` sobe automaticamente um container limpo do **Keycloak 26** importando `infra/realm-export.json` (`RssRealm`, PKCE `S256`, roles `admin` e `user`), aguarda o healthcheck `/health/ready` responder `200` e abre o Angular em `http://localhost:4200`.

### Credenciais de Teste (`RssRealm`)

| Perfil | Nome Fictício | Usuário | Senha | Roles | Comportamento Esperado |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Administrador** | Carlos Eduardo da Silva | `admin` | `123456` | `admin`, `user` | Acesso total (Dashboard, Inspetor JWT, `/userinfo`, `/admin`) |
| **Usuário Padrão** | Maria Fernanda de Souza | `user` | `123456` | `user` | Dashboard e Inspetor JWT liberados; `/admin` bloqueado pelo `roleGuard` (**HTTP 403**) |
| **Keycloak Console** (`http://localhost:8080`) | Admin Console | `admin` | `admin` | Master Admin | Administração do Realm local |

---

## ☁️ Publicação do Keycloak 26 no Google Cloud Run + GitHub Pages

1. Execute [`infra/setup-gcp.sh`](./infra/setup-gcp.sh) no Google Cloud Shell (ou consulte [`infra/cloud-run-service.yaml`](./infra/cloud-run-service.yaml)) para criar o projeto GCP (`rss-angular-keycloak`), o Artifact Registry (`rss-apps`), o secret `rss-angular-keycloak-admin-password` no Secret Manager e o Workload Identity Federation.
2. Envie uma tag (ex.: `v1.0.0`) ou execute `.github/workflows/deploy-keycloak.yml` para compilar e publicar a imagem otimizada do Keycloak 26 no Cloud Run.
3. Cadastre a URL gerada do Cloud Run em **GitHub Settings → Secrets and variables → Actions → Variables** como `KEYCLOAK_URL` (ou atualize `src/environments/environment.gh-pages.ts`).
4. Ative **Settings → Pages → Source: GitHub Actions** — `.github/workflows/deploy-demo.yml` publica o frontend conectado diretamente ao Keycloak 26 real.

---

## 🧪 Qualidade e Builds

```bash
npm run format:check   # Verificação de formatação Prettier
npm run lint           # ESLint estrito (TypeScript + Angular)
npm run test:coverage  # Testes unitários Vitest com cobertura V8
npm run build          # Build de produção
npm run build:gh-pages # Build para GitHub Pages
```

---

## 📂 Estrutura do Projeto

```text
infra/
├── Dockerfile               # Keycloak 26 pré-compilado (--db=dev-mem + cache local + RssRealm embutido)
├── docker-compose.yml       # Keycloak 26 local com healthcheck /health/ready nativo
├── realm-export.json        # RssRealm (PKCE S256, CSP frame-ancestors, URIs localhost + GitHub Pages)
└── cloud-run-service.yaml   # Manifesto Google Cloud Run Always Free Tier
src/app/
├── core/
│   ├── auth/                # AuthService (@rssbr/state-store + KEYCLOAK_EVENT_SIGNAL), guards, Bearer interceptor
│   └── services/            # ThemeService (Escuro/Claro) & ProtectedApiService (endpoints OIDC do Keycloak)
├── pages/                   # Lazy-loaded: login, dashboard, token-inspector, admin, forbidden
└── shared/                  # AppShell, diretiva *appHasRole, TitleCaseCustomPipe
```

<div align="center">
  <hr>
  <p>Desenvolvido com 💻 e ☕ por <strong>Rodrigo S. Santos</strong></p>
  <img src="https://img.shields.io/badge/Local-Imbé%2C%20RS-blue?style=flat-square&logo=googlemaps&logoColor=white" alt="Local">
  <a href="mailto:rodrigoss.br%40gmail.com" target="_blank">
    <img src="https://img.shields.io/badge/Email-rodrigoss.br%40gmail.com-green?style=flat-square&logo=gmail&logoColor=white" alt="Email">
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/Licen%C3%A7a-MIT-yellow?style=flat-square&logo=opensourceinitiative&logoColor=white" alt="Licença: MIT">
  </a>
  <p>© 2026 Todos os direitos reservados.</p>
</div>
