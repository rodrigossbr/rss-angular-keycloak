import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '@core/auth';
import { ThemeService } from '@core/services/theme/theme.service';
import { environment } from '@env/environment';

@Component({
  selector: 'app-login',
  imports: [NgOptimizedImage, MatIconModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  protected readonly auth = inject(AuthService);
  protected readonly theme = inject(ThemeService);
  private readonly route = inject(ActivatedRoute);

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly appVersion = environment.version;
  protected readonly keycloakUrl = environment.keycloak.url;
  protected readonly realmName = environment.keycloak.realm;
  protected readonly isProduction = environment.production;

  protected async login(): Promise<void> {
    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
      await this.auth.login(returnUrl);
    } catch {
      this.errorMessage.set(
        `Não foi possível redirecionar para o Keycloak em ${this.keycloakUrl}. Verifique se o servidor está ativo.`,
      );
      this.loading.set(false);
    }
  }
}
