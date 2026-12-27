<div align="center">
  <img src="./public/img/logo-keycloak.svg" alt="RSS Angular Keycloak" width="140" />
  <h1>RSS Angular Keycloak</h1>
  <p><strong>Ecossistema corporativo de autenticação com Angular 21 + Keycloak 26 — OIDC (PKCE S256), Silent SSO, RBAC, Bearer Interceptor e estado reativo com <code>@rssbr/state-store</code></strong></p>

  <p><a href="./README.md">Read in English</a></p>

  [![Demo ao Vivo](https://img.shields.io/badge/Demo%20ao%20Vivo-GitHub%20Pages-0284c7?style=flat-square&logo=githubpages&logoColor=white)](https://rodrigossbr.github.io/rss-angular-keycloak/)
  [![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev/)
  [![Keycloak](https://img.shields.io/badge/Keycloak-26-000000?style=flat-square&logo=keycloak&logoColor=white)](https://www.keycloak.org/)
  [![@rssbr/state-store](https://img.shields.io/badge/npm-@rssbr/state--store-cb3837?style=flat-square&logo=npm)](https://www.npmjs.com/package/@rssbr/state-store)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.9%20Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-yellow.svg?style=flat-square)](./LICENSE)
</div>

---

## ✨ Destaques Técnicos

- **OIDC Authorization Code Flow + PKCE (`S256`):** Integração real com **Keycloak 26** via `keycloak-angular` v21 e `keycloak-js` v26, com Silent SSO (`public/silent-check-sso.html`) e auto-refresh de tokens.
- **Modo Demo Interativo no GitHub Pages:** O adapter plugável `AUTH_PROVIDER` alterna automaticamente para `MockOidcAuthAdapter` no build `gh-pages` — permitindo testar personas `Admin` e `Usuário`, inspecionar o JWT, validar bloqueio RBAC (403) e testar o Bearer Interceptor direto no navegador, sem precisar de Docker.
- **RBAC Ponta a Ponta:** `authGuard`, `redirectGuard`, `roleGuard` (redirecionando perfis sem permissão para `/forbidden` HTTP 403) e diretiva estrutural reativa `*appHasRole`.
- **HTTP Bearer Interceptor + Simulador de API:** `authBearerInterceptor` injeta `Authorization: Bearer <token>` automaticamente em requisições `/api/*`, com testes ao vivo de `GET /api/profile` (200) e `GET /api/admin/audit` (200 ou 403).
- **Estado Reativo com [`@rssbr/state-store`](https://www.npmjs.com/package/@rssbr/state-store):** Tanto `AuthService` quanto `ThemeService` (tema Escuro/Claro) persistem em `localStorage` com **sincronização em tempo real entre abas** (`syncTabs: true`).
- **Padrão de Engenharia Sênior:** Rotas lazy-loaded standalone, `ChangeDetectionStrategy.OnPush`, Signals, ESLint strict, cobertura Vitest + V8 e esteira CI/CD no GitHub Actions.

---

## 🚀 Como Executar

### Opção 1 — Ambiente Completo Local com Keycloak 26 (Docker)

Pré-requisitos: **Docker & Docker Compose**, **Node.js 20+**.

```bash
npm install
npm start
```

O script `prestart` sobe automaticamente um container limpo do **Keycloak 26** importando `keycloak/realm-export.json` (`RssRealm`, PKCE `S256`, roles `admin` e `user`) e inicia o Angular em `http://localhost:4200`.

| Perfil | Usuário | Senha | Acesso |
| :--- | :---: | :---: | :--- |
| **Administrador** | `admin` | `123456` | Acesso total (Dashboard, Inspetor JWT, API Auditoria, `/admin`) |
| **Usuário Padrão** | `user` | `123456` | Acesso padrão (`/admin` aciona `roleGuard` → HTTP 403) |
| **Keycloak Admin Console** (`http://localhost:8080`) | `admin` | `admin` | Administração do Realm |

### Opção 2 — Modo Demo Interativo (Sem Docker)

```bash
npm run start:demo
```

---

## 🧪 Qualidade e Builds

```bash
# ESLint estrito (TypeScript + Angular)
npm run lint

# Testes unitários com relatório de cobertura V8
npm run test:coverage

# Build de produção (Keycloak OIDC)
npm run build

# Build para GitHub Pages (Demo OIDC Interativo)
npm run build:gh-pages
```

---

## 📂 Estrutura do Projeto

```text
src/app/
├── core/
│   ├── auth/
│   │   ├── adapters/        # KeycloakAuthAdapter & MockOidcAuthAdapter
│   │   ├── guards/          # authGuard, redirectGuard, roleGuard
│   │   ├── interceptors/    # authBearerInterceptor & mockApiInterceptor
│   │   ├── models/          # Token AUTH_PROVIDER, claims JWT, UserState
│   │   └── services/auth/   # AuthService (estende @rssbr/state-store)
│   └── services/            # ThemeService (Dark/Light) & ProtectedApiService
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
