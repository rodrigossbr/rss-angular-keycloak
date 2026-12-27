import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '@env/environment';
import { AuthService } from '../../services/auth/auth.service';

export const authBearerInterceptor: HttpInterceptorFn = (req, next) => {
  const userInfoUrl = `${environment.keycloak.url}/realms/${environment.keycloak.realm}/protocol/openid-connect/userinfo`;
  if (req.url !== userInfoUrl) {
    return next(req);
  }

  const authService = inject(AuthService);
  const token = authService.getAccessToken();

  if (!token) {
    return next(req);
  }

  const authorizedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  return next(authorizedRequest);
};
