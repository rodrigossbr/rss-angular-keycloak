import { Routes } from '@angular/router';
import { authGuard, redirectGuard, roleGuard } from '@core/auth';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [redirectGuard],
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'tokens',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/token-inspector/token-inspector').then((m) => m.TokenInspector),
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] },
    loadComponent: () => import('./pages/admin/admin').then((m) => m.Admin),
  },
  {
    path: 'forbidden',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/forbidden/forbidden').then((m) => m.Forbidden),
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' },
];
