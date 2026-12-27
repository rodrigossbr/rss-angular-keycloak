import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthService } from '@core/auth';
import { environment } from '@env/environment';
import { catchError, firstValueFrom, map, of } from 'rxjs';

export interface ApiCallResult {
  readonly endpoint: string;
  readonly status: number;
  readonly ok: boolean;
  readonly bearerAttached: boolean;
  readonly payload: unknown;
  readonly timestamp: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProtectedApiService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  private get realmBaseUrl(): string {
    return `${environment.keycloak.url}/realms/${environment.keycloak.realm}`;
  }

  public callUserInfo(): Promise<ApiCallResult> {
    const endpoint = `${this.realmBaseUrl}/protocol/openid-connect/userinfo`;
    return this.executeGet(endpoint, Boolean(this.auth.getAccessToken()));
  }

  public callOpenIdConfig(): Promise<ApiCallResult> {
    const endpoint = `${this.realmBaseUrl}/.well-known/openid-configuration`;
    return this.executeGet(endpoint, false);
  }

  private executeGet(endpoint: string, bearerAttached: boolean): Promise<ApiCallResult> {
    return firstValueFrom(
      this.http.get<unknown>(endpoint, { observe: 'response' }).pipe(
        map((response) => ({
          endpoint,
          status: response.status,
          ok: true,
          bearerAttached,
          payload: response.body,
          timestamp: new Date().toISOString(),
        })),
        catchError((error: unknown) => {
          const httpError = error instanceof HttpErrorResponse ? error : null;
          return of<ApiCallResult>({
            endpoint,
            status: httpError?.status ?? 500,
            ok: false,
            bearerAttached,
            payload: httpError?.error ?? { message: 'Falha ao consultar o endpoint do Keycloak.' },
            timestamp: new Date().toISOString(),
          });
        }),
      ),
    );
  }
}
