<div align="center">
  <img src="./public/img/logo-keycloak.svg" alt="RSS Angular Keycloak" width="140" />
  <h1>RSS Angular Keycloak</h1>
  <p><strong>Enterprise Angular 21 + Keycloak 26 Authentication Starter — Real OIDC (PKCE S256), Silent SSO, RBAC, Bearer Interceptor &amp; Reactive Session State with <code>@rssbr/state-store</code></strong></p>

  <p><a href="./README.pt-br.md">Leia em Português (PT-BR)</a></p>

  [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0284c7?style=flat-square&logo=githubpages&logoColor=white)](https://rodrigossbr.github.io/rss-angular-keycloak/)
  [![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev/)
  [![Keycloak](https://img.shields.io/badge/Keycloak-26-000000?style=flat-square&logo=keycloak&logoColor=white)](https://www.keycloak.org/)
  [![Cloud Run](https://img.shields.io/badge/Google%20Cloud%20Run-Free%20Tier-4285F4?style=flat-square&logo=googlecloud&logoColor=white)](https://cloud.google.com/run)
  [![@rssbr/state-store](https://img.shields.io/badge/npm-@rssbr/state--store-cb3837?style=flat-square&logo=npm)](https://www.npmjs.com/package/@rssbr/state-store)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9%20Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)
</div>

---

## ✨ Highlights

- **100% Real Keycloak 26 OIDC (`Authorization Code Flow + PKCE S256`):** Both local development (Docker Compose) and the live GitHub Pages demo authenticate against a real **Keycloak 26** instance (deployed on **Google Cloud Run Always Free Tier** with an optimized pre-built image).
- **Silent SSO & Auto-Refresh:** Transparent session check via `public/silent-check-sso.html` (subpath-aware via `document.baseURI`) and `withAutoRefreshToken()`.
- **End-to-End RBAC:** Functional `authGuard`, `redirectGuard`, `roleGuard` (redirecting unauthorized users to `/forbidden` HTTP 403), and a Signals-driven `*appHasRole` structural directive.
- **HTTP Bearer Interceptor + Real Keycloak OIDC Endpoints:** `authBearerInterceptor` attaches the real Keycloak `Authorization: Bearer <token>` header to `GET /protocol/openid-connect/userinfo`, alongside live OIDC Discovery (`/.well-known/openid-configuration`).
- **JWT Claims & Session Inspector:** View color-coded Base64URL JWT segments, decoded Keycloak claims, live expiration countdown, and 1-click Force Token Refresh.
- **Reactive State with [`@rssbr/state-store`](https://www.npmjs.com/package/@rssbr/state-store):** Both `AuthService` and `ThemeService` (Dark/Light) persist to `localStorage` with real-time **cross-tab synchronization** (`syncTabs: true`).

---

## 🚀 Quick Start (Local Docker + Keycloak 26)

Prerequisites: **Docker & Docker Compose**, **Node.js 20+**.

```bash
npm install
npm start
```

`npm start` automatically runs `prestart` to start a clean **Keycloak 26** container with `infra/realm-export.json` (`RssRealm`, PKCE `S256`, roles `admin` & `user`), waits until `/health/ready` responds `200`, and launches Angular on `http://localhost:4200`.

### Test Credentials (`RssRealm`)

| Role | Username | Password | Access |
| :--- | :---: | :---: | :--- |
| **Admin** | `admin` | `123456` | Full access (Dashboard, JWT Inspector, Audit API, `/admin`) |
| **Standard User** | `user` | `123456` | Standard access (`/admin` triggers `roleGuard` → HTTP 403) |
| **Keycloak Console** (`http://localhost:8080`) | `admin` | `admin` | Local Realm Administration |

---

## ☁️ Deploying Keycloak 26 to Google Cloud Run + GitHub Pages

1. Provision the GCP project (`rss-angular-keycloak`), Artifact Registry (`rss-apps`), Secret Manager (`rss-angular-keycloak-admin-password`), and Workload Identity Federation (see instructions in [`infra/cloud-run-service.yaml`](./infra/cloud-run-service.yaml)).
2. Push a tag (e.g. `v1.0.0`) or run `.github/workflows/deploy-keycloak.yml` to build & deploy the optimized Keycloak 26 image to Cloud Run.
3. Save the generated Cloud Run URL in **GitHub Settings → Secrets and variables → Actions → Variables** as `KEYCLOAK_URL` (or update `src/environments/environment.gh-pages.ts`).
4. Enable **Settings → Pages → Source: GitHub Actions** — `.github/workflows/deploy-demo.yml` publishes the frontend connected directly to your live Keycloak 26 server.

---

## 🧪 Quality & Builds

```bash
npm run lint           # Strict TypeScript + Angular ESLint
npm run test:coverage  # Vitest unit tests with V8 coverage
npm run build          # Production build
npm run build:gh-pages # GitHub Pages build
```

---

## 📂 Architecture

```text
infra/
├── Dockerfile               # Pre-built Keycloak 26 (--db=dev-mem + baked RssRealm)
├── docker-compose.yml       # Local Keycloak 26 with native healthcheck
├── realm-export.json        # RssRealm (PKCE S256, localhost + GitHub Pages URIs, roles)
└── cloud-run-service.yaml   # Google Cloud Run Always Free Tier manifest
src/app/
├── core/
│   ├── auth/                # AuthService (@rssbr/state-store), guards, Bearer interceptor
│   └── services/            # ThemeService (Dark/Light) & ProtectedApiService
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
