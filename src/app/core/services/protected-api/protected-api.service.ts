import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, firstValueFrom, map, of } from 'rxjs';
import { environment } from '@env/environment';

export interface ApiCallResult {
  readonly endpoint: string;
  readonly status: number;
  readonly ok: boolean;
  readonly authorizationHeader: string | null;
  readonly payload: unknown;
  readonly timestamp: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProtectedApiService {
  private readonly http = inject(HttpClient);

  public callProfile(): Promise<ApiCallResult> {
    return this.executeGet(`${environment.apiBaseUrl}/profile`);
  }

  public callAdminAudit(): Promise<ApiCallResult> {
    return this.executeGet(`${environment.apiBaseUrl}/admin/audit`);
  }

  private executeGet(endpoint: string): Promise<ApiCallResult> {
    return firstValueFrom(
      this.http.get<unknown>(endpoint, { observe: 'response' }).pipe(
        map((response) => ({
          endpoint,
          status: response.status,
          ok: true,
          authorizationHeader: response.headers.get('X-Echo-Authorization'),
          payload: response.body,
          timestamp: new Date().toISOString(),
        })),
        catchError((error: unknown) => {
          const httpError = error instanceof HttpErrorResponse ? error : null;
          return of<ApiCallResult>({
            endpoint,
            status: httpError?.status ?? 500,
            ok: false,
            authorizationHeader: httpError?.headers.get('X-Echo-Authorization') ?? null,
            payload: httpError?.error ?? { message: 'Falha ao consultar o endpoint protegido.' },
            timestamp: new Date().toISOString(),
          });
        }),
      ),
    );
  }
}
