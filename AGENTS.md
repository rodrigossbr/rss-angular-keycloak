# AGENTS.md — rss-angular-keycloak

Stack: Angular 21 (`@angular/core@^21.2.4`), Keycloak 26 (`keycloak-angular@^21.0.0`, `keycloak-js@^26.2.3`), `@rssbr/state-store@^2.0.2`, TypeScript 5.9 (strict), SCSS, Vitest 4 + V8 coverage.

## Angular v21 Rules
- Target Angular v21 only — standalone components, explicit `changeDetection: ChangeDetectionStrategy.OnPush`, Signals (`signal()`, `computed()`, `input()`), `inject()`, `@if`/`@for`, `NgOptimizedImage`, lazy-loaded routes, strict TypeScript (no `any`).
- Place every tested unit in its own dedicated folder.
- Keep helper logic as private class methods inside services/adapters (avoid standalone helper functions in service files).

## Auth Architecture
- `AUTH_PROVIDER` token switches cleanly between `KeycloakAuthAdapter` (real Keycloak 26 OIDC + PKCE S256) and `MockOidcAuthAdapter` (interactive GitHub Pages demo mode via `environment.gh-pages.ts`).
- `AuthService` and `ThemeService` extend `StateStoreService<T>` from `@rssbr/state-store` with `storage: 'local'` and `syncTabs: true`.
- Validate after edits: `npm run lint && npm run test:coverage && npm run build && npm run build:gh-pages`.
