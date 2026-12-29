<div align="center">
  <img src="./public/img/logo-with-name.png" alt="RSS Angular Keycloak" width="240" />
  <h1>RSS Angular Keycloak</h1>
  <p><strong>Practical demonstration of integrating Angular 21 with Keycloak 26 — Real OAuth2 / OIDC (PKCE S256), Silent SSO, RBAC, Bearer Interceptor &amp; Reactive State with <code>@rssbr/state-store</code></strong></p>

  <p><a href="./README.pt-br.md">Leia em Português (PT-BR)</a></p>

  [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0284c7?style=flat-square&logo=githubpages&logoColor=white)](https://rodrigossbr.github.io/rss-angular-keycloak/?lang=en)
  [![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev/)
  [![Keycloak](https://img.shields.io/badge/Keycloak-26-000000?style=flat-square&logo=keycloak&logoColor=white)](https://www.keycloak.org/)
  [![Cloud Run](https://img.shields.io/badge/Google%20Cloud%20Run-Free%20Tier-4285F4?style=flat-square&logo=googlecloud&logoColor=white)](https://cloud.google.com/run)
  [![@rssbr/state-store](https://img.shields.io/badge/npm-@rssbr/state--store-cb3837?style=flat-square&logo=npm)](https://www.npmjs.com/package/@rssbr/state-store)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9%20Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)
</div>

---

> [!IMPORTANT]
> **About this project:** This repository is a **real-world demonstration and reference architecture of integrating Angular with Keycloak** (OAuth2 / OpenID Connect). Both the local Docker environment and the [Live Demo on GitHub Pages](https://rodrigossbr.github.io/rss-angular-keycloak/?lang=en) authenticate against a **real Keycloak 26 server** (deployed on Google Cloud Run), redirecting users to Keycloak's official login screen and issuing real RS256-signed JWTs.

---

## 🔗 How the Angular ↔ Keycloak Integration Works

This project demonstrates the full enterprise authentication lifecycle between a Single Page Application (**Angular 21**) and an Identity & Access Management server (**Keycloak 26**):

```mermaid
sequenceDiagram
  autonumber
  actor User as Browser / User
  participant App as Angular 21 App
  participant Store as @rssbr/state-store
  participant KC as Keycloak 26 (RssRealm)

  User->>App: Opens /dashboard
  App->>KC: Silent SSO check (check-sso + PKCE S256)
  KC-->>App: Not authenticated
  App-->>User: Redirects to /login
  User->>App: Clicks "Login com Keycloak (OIDC)"
  App->>KC: Authorization Code + PKCE challenge (S256)
  User->>KC: Enters credentials on Keycloak Login Page
  KC-->>App: Redirects to /dashboard?code=...
  App->>KC: Exchanges code + PKCE verifier for JWT tokens
  KC-->>App: Access Token + ID Token + Refresh Token (RS256)
  App->>Store: KEYCLOAK_EVENT_SIGNAL (Ready) -> syncUser()
  App->>KC: GET /protocol/openid-connect/userinfo (Authorization: Bearer <jwt>)
  KC-->>App: 200 OK (verified OIDC user claims)
```

### Key Integration Pillars Demonstrated

1. **OIDC Bootstrap & Reactive Event Sync (`provideKeycloak` + `KEYCLOAK_EVENT_SIGNAL`):**
   - Configured in `src/app/app.config.ts` using `keycloak-angular` v21 with `Authorization Code Flow + PKCE (S256)`, `check-sso`, subpath-safe `silentCheckSsoRedirectUri` (`document.baseURI`), and `withAutoRefreshToken()`.
   - `AuthService` listens reactively to `KEYCLOAK_EVENT_SIGNAL` (`Ready`, `AuthSuccess`, `AuthRefreshSuccess`, `AuthLogout`) so session state stays synchronized automatically across initial login, silent token renewals, and logout.
2. **JWT Claims & Cross-Tab Session State ([`@rssbr/state-store`](https://www.npmjs.com/package/@rssbr/state-store)):**
   - User identity (`sub`, `preferred_username`, `email`, `given_name`, `family_name`, `realm_access.roles`, `iat`, `exp`) is extracted directly from Keycloak's decoded tokens (`idTokenParsed` + `tokenParsed`) — avoiding extra profile round-trips — and stored as reactive Signals persisted in `localStorage` with `syncTabs: true`.
3. **Role-Based Access Control (RBAC) in Routes & Templates:**
   - **`authGuard` / `redirectGuard`:** Protect private routes and prevent logged-in users from returning to `/login`.
   - **`roleGuard`:** Reads `route.data['roles']` against Keycloak realm roles (`admin`, `user`) and redirects unauthorized users to `/forbidden` (**HTTP 403**).
   - **`*appHasRole` Directive:** Signal-driven structural directive that conditionally renders UI blocks based on Keycloak roles.
4. **Functional HTTP Bearer Interceptor (`authBearerInterceptor`):**
   - Automatically attaches `Authorization: Bearer <access_token>` to outgoing protected requests — demonstrated live in the Dashboard against Keycloak's real `/protocol/openid-connect/userinfo` endpoint alongside OIDC Discovery (`/.well-known/openid-configuration`).
5. **Live JWT Inspector & Token Lifecycle:**
   - Dedicated `/tokens` page highlighting Base64URL Header, Payload, and Signature segments, decoded claims, live expiration countdown, and 1-click **Force Refresh** (`keycloak.updateToken(-1)`).

---

## ✨ Highlights

- **100% Real Keycloak 26 OIDC:** Zero auth mocks in production — real Keycloak login screen both locally (Docker) and online (Google Cloud Run Free Tier + GitHub Pages).
- **Modern Angular 21 Architecture:** Standalone lazy-loaded routes, `ChangeDetectionStrategy.OnPush`, Signals, `NgOptimizedImage`, strict TypeScript (no `any`), and Dark/Light theme synced across tabs.
- **High Quality & CI/CD:** Strict ESLint (`typescript-eslint` + `angular-eslint`), Prettier, Vitest + V8 coverage (~99% lines / 100% on TypeScript units), and automated GitHub Actions workflows.

---

## 🚀 Quick Start (Local Docker + Keycloak 26)

Prerequisites: **Docker & Docker Compose**, **Node.js 20+**.

```bash
npm install
npm start
```

`npm start` automatically runs `prestart` to spin up a clean **Keycloak 26** container importing `infra/realm-export.json` (`RssRealm`, PKCE `S256`, roles `admin` & `user`), waits until `/health/ready` responds `200`, and launches Angular on `http://localhost:4200`.

### Test Credentials (`RssRealm`)

| Profile | Name | Username | Password | Roles | Expected Behavior |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Administrator** | Carlos Eduardo da Silva | `admin` | `123456` | `admin`, `user` | Full access (Dashboard, JWT Inspector, `/userinfo`, `/admin`) |
| **Standard User** | Maria Fernanda de Souza | `user` | `123456` | `user` | Dashboard & JWT Inspector allowed; `/admin` blocked by `roleGuard` (**HTTP 403**) |
| **Keycloak Console** (`http://localhost:8080`) | Admin Console | `admin` | `admin` | Master Admin | Local Realm administration |

---

## ☁️ Deploying Keycloak 26 to Google Cloud Run + GitHub Pages

1. Run [`infra/setup-gcp.sh`](./infra/setup-gcp.sh) in Google Cloud Shell (or follow [`infra/cloud-run-service.yaml`](./infra/cloud-run-service.yaml)) to provision the GCP project (`rss-angular-keycloak`), Artifact Registry (`rss-apps`), Secret Manager (`rss-angular-keycloak-admin-password`), and Workload Identity Federation.
2. Push a tag (e.g. `v1.0.0`) or run `.github/workflows/deploy-keycloak.yml` to build & deploy the optimized Keycloak 26 image to Cloud Run.
3. Save the generated Cloud Run URL in **GitHub Settings → Secrets and variables → Actions → Variables** as `KEYCLOAK_URL` (or update `src/environments/environment.gh-pages.ts`).
4. Enable **Settings → Pages → Source: GitHub Actions** — `.github/workflows/deploy-demo.yml` publishes the frontend connected directly to your live Keycloak 26 server.

---

## 🧪 Quality & Builds

```bash
npm run format:check   # Prettier formatting check
npm run lint           # Strict TypeScript + Angular ESLint
npm run test:coverage  # Vitest unit tests with V8 coverage
npm run build          # Production build
npm run build:gh-pages # GitHub Pages build
```

---

## 📂 Architecture

```text
infra/
├── Dockerfile               # Pre-built Keycloak 26 (--db=dev-mem + local cache + baked RssRealm)
├── docker-compose.yml       # Local Keycloak 26 with native /health/ready healthcheck
├── realm-export.json        # RssRealm (PKCE S256, CSP frame-ancestors, localhost + GitHub Pages URIs)
└── cloud-run-service.yaml   # Google Cloud Run Always Free Tier manifest
src/app/
├── core/
│   ├── auth/                # AuthService (@rssbr/state-store + KEYCLOAK_EVENT_SIGNAL), guards, Bearer interceptor
│   └── services/            # ThemeService (Dark/Light) & ProtectedApiService (Keycloak OIDC endpoints)
├── pages/                   # Lazy-loaded: login, dashboard, token-inspector, admin, forbidden
└── shared/                  # AppShell, *appHasRole directive, TitleCaseCustomPipe
```

<div align="center">
  <hr>
  <p>Developed with 💻 and ☕ by <strong>Rodrigo S. Santos</strong></p>
  <img src="https://img.shields.io/badge/Location-Imbé%2C%20RS-blue?style=flat-square&logo=googlemaps&logoColor=white" alt="Location">
  <a href="mailto:rodrigoss.br%40gmail.com" target="_blank">
    <img src="https://img.shields.io/badge/Email-rodrigoss.br%40gmail.com-green?style=flat-square&logo=gmail&logoColor=white" alt="Email">
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square&logo=opensourceinitiative&logoColor=white" alt="License: MIT">
  </a>
  <p>© 2026 All rights reserved.</p>
</div>
