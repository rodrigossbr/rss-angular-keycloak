import { JsonPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnDestroy,
  signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/auth';
import {
  ApiCallResult,
  ProtectedApiService,
} from '@core/services/protected-api/protected-api.service';
import { RssI18nTranslatePipe, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { AppShell, HasRoleDirective, TitleCaseCustomPipe } from '@shared/index';

@Component({
  selector: 'app-dashboard',
  imports: [
    JsonPipe,
    MatIconModule,
    RouterLink,
    RssI18nTranslatePipe,
    AppShell,
    HasRoleDirective,
    TitleCaseCustomPipe,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard implements OnDestroy {
  protected readonly auth = inject(AuthService);
  private readonly i18n = inject(RssI18nTranslateService);
  private readonly protectedApi = inject(ProtectedApiService);

  protected readonly nowSeconds = signal(Math.floor(Date.now() / 1000));
  protected readonly refreshing = signal(false);
  protected readonly refreshStatusKey = signal<'updated' | 'still-valid' | null>(null);
  protected readonly apiLoading = signal(false);
  protected readonly apiResult = signal<ApiCallResult | null>(null);

  protected readonly refreshStatus = computed(() => {
    const key = this.refreshStatusKey();
    if (!key) {
      return null;
    }
    return key === 'updated'
      ? this.i18n.t('dashboard.refreshUpdatedMsg')
      : this.i18n.t('dashboard.refreshStillValidMsg');
  });

  protected readonly remainingSeconds = computed(() => {
    const exp = this.auth.state().tokenExpiresAt;
    if (!exp) {
      return 0;
    }
    return Math.max(0, exp - this.nowSeconds());
  });

  protected readonly formattedCountdown = computed(() => {
    const total = this.remainingSeconds();
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  });

  private readonly timerId: ReturnType<typeof setInterval>;

  public constructor() {
    this.timerId = setInterval(() => {
      this.nowSeconds.set(Math.floor(Date.now() / 1000));
    }, 1000);
  }

  public ngOnDestroy(): void {
    clearInterval(this.timerId);
  }

  protected async forceRefresh(): Promise<void> {
    this.refreshing.set(true);
    this.refreshStatusKey.set(null);
    try {
      const updated = await this.auth.refreshSession(-1);
      this.nowSeconds.set(Math.floor(Date.now() / 1000));
      this.refreshStatusKey.set(updated ? 'updated' : 'still-valid');
    } finally {
      this.refreshing.set(false);
    }
  }

  protected async testUserInfoEndpoint(): Promise<void> {
    this.apiLoading.set(true);
    try {
      this.apiResult.set(await this.protectedApi.callUserInfo());
    } finally {
      this.apiLoading.set(false);
    }
  }

  protected async testOpenIdConfigEndpoint(): Promise<void> {
    this.apiLoading.set(true);
    try {
      this.apiResult.set(await this.protectedApi.callOpenIdConfig());
    } finally {
      this.apiLoading.set(false);
    }
  }
}
