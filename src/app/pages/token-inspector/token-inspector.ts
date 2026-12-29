import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '@core/auth';
import { I18nService } from '@core/services/i18n/i18n.service';
import { AppShell } from '@shared/index';

interface JwtParts {
  readonly header: string;
  readonly payload: string;
  readonly signature: string;
}

@Component({
  selector: 'app-token-inspector',
  imports: [JsonPipe, MatIconModule, AppShell],
  templateUrl: './token-inspector.html',
  styleUrl: './token-inspector.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TokenInspector {
  protected readonly auth = inject(AuthService);
  protected readonly i18n = inject(I18nService);

  protected readonly copied = signal(false);
  protected readonly refreshing = signal(false);

  protected readonly rawToken = computed(() => {
    this.auth.state();
    return this.auth.getAccessToken() ?? '';
  });

  protected readonly decodedClaims = computed(() => {
    this.auth.state();
    return this.auth.getTokenClaims();
  });

  protected readonly jwtParts = computed<JwtParts>(() => {
    const [header = '', payload = '', signature = ''] = this.rawToken().split('.');
    return { header, payload, signature };
  });

  protected async copyToken(): Promise<void> {
    const token = this.rawToken();
    const clipboard =
      typeof navigator !== 'undefined' ? (navigator as Partial<Navigator>).clipboard : undefined;
    if (!token || !clipboard) {
      return;
    }

    try {
      await clipboard.writeText(token);
      this.copied.set(true);
      setTimeout(() => {
        this.copied.set(false);
      }, 2000);
    } catch {
      this.copied.set(false);
    }
  }

  protected async refreshToken(): Promise<void> {
    this.refreshing.set(true);
    try {
      await this.auth.refreshSession(-1);
    } finally {
      this.refreshing.set(false);
    }
  }
}
