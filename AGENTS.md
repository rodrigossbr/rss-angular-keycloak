# AGENTS.md — rss-angular-keycloak

Stack: Angular 21 (`@angular/core@^21.2.4`), Keycloak 26 (`keycloak-angular@^21.0.0`, `keycloak-js@^26.2.3`), `@rssbr/state-store@^2.0.2`, TypeScript 5.9 (strict), SCSS, Vitest 4 + V8 coverage.

## Angular v21 Rules
- Target Angular v21 only — standalone components, explicit `changeDetection: ChangeDetectionStrategy.OnPush`, Signals (`signal()`, `computed()`, `input()`), `inject()`, `@if`/`@for`, `NgOptimizedImage`, lazy-loaded routes, strict TypeScript (no `any`).
- Place every tested unit in its own dedicated folder.
- Keep helper logic as private class methods inside services (avoid standalone helper functions in service files).

## Auth & Deploy Architecture
- 100% real **Keycloak 26** OIDC integration (`Authorization Code Flow + PKCE S256`, Silent SSO, `withAutoRefreshToken()`).
- Locally runs via Docker Compose (`keycloak/docker-compose.yml`); on GitHub Pages connects to the optimized Keycloak 26 container deployed on Google Cloud Run (`keycloak/Dockerfile` + `keycloak/infra/cloud-run-service.yaml` + `.github/workflows/deploy-keycloak.yml`).
- `AuthService` and `ThemeService` extend `StateStoreService<T>` from `@rssbr/state-store` with `storage: 'local'` and `syncTabs: true`.
- Redirect URIs resolve against `document.baseURI` so both `/` (localhost) and `/rss-angular-keycloak/` (GitHub Pages) work identically.
- Validate after edits: `npm run lint && npm run test:coverage && npm run build && npm run build:gh-pages`.
