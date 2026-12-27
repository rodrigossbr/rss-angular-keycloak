<div align="center">
  <img src="./public/img/logo-keycloak.svg" alt="RSS Angular Keycloak" width="140" />
  <h1>RSS Angular Keycloak</h1>
  <p><strong>Enterprise Angular 21 + Keycloak 26 Authentication Starter — OIDC (PKCE S256), Silent SSO, RBAC, Bearer Interceptor &amp; Reactive Session State with <code>@rssbr/state-store</code></strong></p>

  <p><a href="./README.pt-br.md">Leia em Português (PT-BR)</a></p>

  [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0284c7?style=flat-square&logo=githubpages&logoColor=white)](https://rodrigossbr.github.io/rss-angular-keycloak/)
  [![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev/)
  [![Keycloak](https://img.shields.io/badge/Keycloak-26-000000?style=flat-square&logo=keycloak&logoColor=white)](https://www.keycloak.org/)
  [![@rssbr/state-store](https://img.shields.io/badge/npm-@rssbr/state--store-cb3837?style=flat-square&logo=npm)](https://www.npmjs.com/package/@rssbr/state-store)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9%20Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)
</div>

---

## ✨ Highlights

- **OIDC Authorization Code Flow + PKCE (`S256`):** Real **Keycloak 26** integration via `keycloak-angular` v21 & `keycloak-js` v26 with Silent SSO (`public/silent-check-sso.html`) and automatic token refresh.
- **Interactive GitHub Pages Demo Mode:** Pluggable `AUTH_PROVIDER` adapter swaps seamlessly to `MockOidcAuthAdapter` on GitHub Pages — test Admin vs. User personas, live JWT inspection, RBAC 403 blocking, and Bearer Interceptor directly in the browser without Docker.
- **End-to-End RBAC:** Functional `authGuard`, `redirectGuard`, `roleGuard` (redirecting unauthorized users to `/forbidden` HTTP 403), and a Signals-driven `*appHasRole` structural directive.
- **HTTP Bearer Interceptor + API Tester:** `authBearerInterceptor` attaches `Authorization: Bearer <token>` to `/api/*` requests, verifiable live via `GET /api/profile` (200) and `GET /api/admin/audit` (200 / 403).
- **Reactive State with [`@rssbr/state-store`](https://www.npmjs.com/package/@rssbr/state-store):** Both `AuthService` and `ThemeService` (Dark/Light) persist to `localStorage` with real-time **cross-tab synchronization** (`syncTabs: true`).
- **Production Engineering Standards:** Standalone lazy-loaded routes, `ChangeDetectionStrategy.OnPush`, Signals, strict ESLint (`typescript-eslint` + `angular-eslint`), Vitest + V8 coverage, and GitHub Actions CI/CD.

---

## 🚀 Quick Start

### Option 1 — Full Local Stack with Keycloak 26 (Docker)

Prerequisites: **Docker & Docker Compose**, **Node.js 20+**.

```bash
npm install
npm start
```

`npm start` automatically runs `prestart` to spin up a clean **Keycloak 26** container with `keycloak/realm-export.json` (`RssRealm`, PKCE `S256`, roles `admin` & `user`) and launches Angular on `http://localhost:4200`.

| Role | Username | Password | Access |
| :--- | :---: | :---: | :--- |
| **Admin** | `admin` | `123456` | Full access (Dashboard, JWT Inspector, Audit API, `/admin`) |
| **Standard User** | `user` | `123456` | Standard access (`/admin` triggers `roleGuard` → HTTP 403) |
| **Keycloak Console** (`http://localhost:8080`) | `admin` | `admin` | Realm Administration |

### Option 2 — Interactive Demo Mode (No Docker Required)

```bash
npm run start:demo
```

---

## 🧪 Quality & Builds

```bash
# Strict TypeScript + Angular ESLint
npm run lint

# Run all unit tests with V8 coverage report
npm run test:coverage

# Production build (Keycloak OIDC)
npm run build

# GitHub Pages build (Interactive Demo OIDC)
npm run build:gh-pages
```

---

## 📂 Architecture

```text
src/app/
├── core/
│   ├── auth/
│   │   ├── adapters/        # KeycloakAuthAdapter & MockOidcAuthAdapter
│   │   ├── guards/          # authGuard, redirectGuard, roleGuard
│   │   ├── interceptors/    # authBearerInterceptor & mockApiInterceptor
│   │   ├── models/          # AUTH_PROVIDER token, JWT claims, UserState
│   │   └── services/auth/   # AuthService (extends @rssbr/state-store)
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
