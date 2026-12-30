import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '@core/auth';
import { ThemeService } from '@core/services/theme/theme.service';
import { environment } from '@env/environment';
import { RssI18nTranslatePipe, RssI18nTranslateService } from '@rssbr/i18n-translate';

@Component({
  selector: 'app-login',
  imports: [NgOptimizedImage, MatIconModule, RssI18nTranslatePipe],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  protected readonly auth = inject(AuthService);
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(RssI18nTranslateService);
  private readonly route = inject(ActivatedRoute);

  protected readonly loading = signal(false);
  protected readonly loginFailed = signal(false);
  protected readonly appVersion = environment.version;
  protected readonly keycloakUrl = environment.keycloak.url;
  protected readonly realmName = environment.keycloak.realm;
  protected readonly isProduction = environment.production;

  protected async login(): Promise<void> {
    this.loading.set(true);
    this.loginFailed.set(false);

    try {
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
      await this.auth.login(returnUrl);
    } catch {
      this.loginFailed.set(true);
      this.loading.set(false);
    }
  }
}
