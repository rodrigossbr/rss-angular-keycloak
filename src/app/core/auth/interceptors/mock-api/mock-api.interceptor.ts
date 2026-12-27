import {
  HttpErrorResponse,
  HttpHeaders,
  HttpInterceptorFn,
  HttpResponse,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { of, throwError } from 'rxjs';
import { environment } from '@env/environment';
import { AuthService } from '../../services/auth/auth.service';

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.apiBaseUrl)) {
    return next(req);
  }

  const authHeader = req.headers.get('Authorization');
  const headers = new HttpHeaders(
    authHeader ? { 'X-Echo-Authorization': authHeader } : {},
  );

  if (!authHeader?.startsWith('Bearer ')) {
    return throwError(
      () =>
        new HttpErrorResponse({
          status: 401,
          statusText: 'Unauthorized',
          url: req.url,
          headers,
          error: {
            error: 'unauthorized',
            message: 'Header Authorization: Bearer <token> ausente.',
          },
        }),
    );
  }

  const authService = inject(AuthService);
  const state = authService.getState();

  if (req.url.endsWith('/profile')) {
    return of(
      new HttpResponse({
        status: 200,
        url: req.url,
        headers,
        body: {
          status: 'authorized',
          realm: environment.keycloak.realm,
          subject: state.id,
          username: state.username,
          email: state.email,
          roles: state.roles,
          authMode: state.authMode,
        },
      }),
    );
  }

  if (req.url.endsWith('/admin/audit')) {
    if (!authService.hasRole('admin')) {
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 403,
            statusText: 'Forbidden',
            url: req.url,
            headers,
            error: {
              error: 'insufficient_scope',
              requiredRole: 'admin',
              userRoles: state.roles,
              message: 'Acesso negado: role "admin" obrigatória para consultar auditoria.',
            },
          }),
      );
    }

    return of(
      new HttpResponse({
        status: 200,
        url: req.url,
        headers,
        body: {
          status: 'granted',
          requiredRole: 'admin',
          realm: environment.keycloak.realm,
          totalEvents: 3,
          events: [
            { action: 'OIDC_LOGIN_PKCE', actor: state.username, result: 'SUCCESS' },
            { action: 'TOKEN_REFRESH', actor: state.username, result: 'SUCCESS' },
            { action: 'RBAC_ADMIN_CHECK', actor: state.username, result: 'ALLOWED' },
          ],
        },
      }),
    );
  }

  return next(req);
};
