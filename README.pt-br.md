<div align="center">
  <img src="./public/img/logo-keycloak.svg" alt="RSS Angular Keycloak" width="140" />
  <h1>RSS Angular Keycloak</h1>
  <p><strong>Ecossistema corporativo de autenticação com Angular 21 + Keycloak 26 — OIDC real (PKCE S256), Silent SSO, RBAC, Bearer Interceptor e estado reativo com <code>@rssbr/state-store</code></strong></p>

  <p><a href="./README.md">Read in English</a></p>

  [![Demo ao Vivo](https://img.shields.io/badge/Demo%20ao%20Vivo-GitHub%20Pages-0284c7?style=flat-square&logo=githubpages&logoColor=white)](https://rodrigossbr.github.io/rss-angular-keycloak/)
  [![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev/)
  [![Keycloak](https://img.shields.io/badge/Keycloak-26-000000?style=flat-square&logo=keycloak&logoColor=white)](https://www.keycloak.org/)
  [![Cloud Run](https://img.shields.io/badge/Google%20Cloud%20Run-Free%20Tier-4285F4?style=flat-square&logo=googlecloud&logoColor=white)](https://cloud.google.com/run)
  [![@rssbr/state-store](https://img.shields.io/badge/npm-@rssbr/state--store-cb3837?style=flat-square&logo=npm)](https://www.npmjs.com/package/@rssbr/state-store)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9%20Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-yellow.svg?style=flat-square)](./LICENSE)
</div>

---

## ✨ Destaques Técnicos

- **100% Keycloak 26 Real (`Authorization Code Flow + PKCE S256`):** Tanto o ambiente local (Docker Compose) quanto a demo no GitHub Pages autenticam diretamente na tela oficial de login de um servidor **Keycloak 26** real (hospedado no **Google Cloud Run Always Free Tier** com imagem pré-compilada).
- **Silent SSO & Auto-Refresh:** Checagem silenciosa de sessão via `public/silent-check-sso.html` (compatível com subpath via `document.baseURI`) e `withAutoRefreshToken()`.
- **RBAC Ponta a Ponta:** `authGuard`, `redirectGuard`, `roleGuard` (redirecionando perfis sem permissão para `/forbidden` HTTP 403) e diretiva estrutural reativa `*appHasRole`.
- **HTTP Bearer Interceptor + Endpoints OIDC Reais do Keycloak:** `authBearerInterceptor` injeta o JWT real do Keycloak (`Authorization: Bearer <token>`) em `GET /protocol/openid-connect/userinfo`, além da consulta real ao OIDC Discovery (`/.well-known/openid-configuration`).
- **Inspetor de JWT & Sessão:** Visualização colorida dos segmentos Base64URL, claims decodificados do Keycloak, contagem regressiva de expiração e botão de Force Refresh.
- **Estado Reativo com [`@rssbr/state-store`](https://www.npmjs.com/package/@rssbr/state-store):** Tanto `AuthService` quanto `ThemeService` (Escuro/Claro) persistem em `localStorage` com **sincronização entre abas** (`syncTabs: true`).

---

## 🚀 Como Executar Localmente (Docker + Keycloak 26)

Pré-requisitos: **Docker & Docker Compose**, **Node.js 20+**.

```bash
npm install
npm start
```

O script `prestart` sobe automaticamente um container limpo do **Keycloak 26** importando `infra/realm-export.json` (`RssRealm`, PKCE `S256`, roles `admin` e `user`), aguarda o healthcheck `/health/ready` responder `200` e abre o Angular em `http://localhost:4200`.

### Credenciais de Teste (`RssRealm`)

| Perfil | Usuário | Senha | Acesso |
| :--- | :---: | :---: | :--- |
| **Administrador** | `admin` | `123456` | Acesso total (Dashboard, Inspetor JWT, API Auditoria, `/admin`) |
| **Usuário Padrão** | `user` | `123456` | Acesso padrão (`/admin` aciona `roleGuard` → HTTP 403) |
| **Keycloak Admin Console** (`http://localhost:8080`) | `admin` | `admin` | Administração do Realm local |

---

## ☁️ Publicação do Keycloak 26 no Google Cloud Run + GitHub Pages

1. Crie o projeto GCP (`rss-angular-keycloak`), o Artifact Registry (`rss-apps`), o secret `rss-angular-keycloak-admin-password` no Secret Manager e o Workload Identity Federation (veja instruções em [`infra/cloud-run-service.yaml`](./infra/cloud-run-service.yaml)).
2. Envie uma tag (ex.: `v1.0.0`) ou execute `.github/workflows/deploy-keycloak.yml` para compilar e publicar a imagem otimizada do Keycloak 26 no Cloud Run.
3. Cadastre a URL gerada do Cloud Run em **GitHub Settings → Secrets and variables → Actions → Variables** como `KEYCLOAK_URL` (ou atualize `src/environments/environment.gh-pages.ts`).
4. Ative **Settings → Pages → Source: GitHub Actions** — `.github/workflows/deploy-demo.yml` publica o frontend conectado diretamente ao Keycloak 26 real.

---

## 🧪 Qualidade e Builds

```bash
npm run lint           # ESLint estrito (TypeScript + Angular)
npm run test:coverage  # Testes unitários Vitest com cobertura V8
npm run build          # Build de produção
npm run build:gh-pages # Build para GitHub Pages
```

---

## 📂 Estrutura do Projeto

```text
infra/
├── Dockerfile               # Keycloak 26 pré-compilado (--db=dev-mem + RssRealm embutido)
├── docker-compose.yml       # Keycloak 26 local com healthcheck nativo
├── realm-export.json        # RssRealm (PKCE S256, URIs localhost + GitHub Pages, roles)
└── cloud-run-service.yaml   # Manifesto Google Cloud Run Always Free Tier
src/app/
├── core/
│   ├── auth/                # AuthService (@rssbr/state-store), guards, Bearer interceptor
│   └── services/            # ThemeService (Escuro/Claro) & ProtectedApiService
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
