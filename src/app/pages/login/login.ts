import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, DEMO_PERSONAS, DemoPersona, DemoPersonaId } from '@core/auth';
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
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly appVersion = environment.version;
  protected readonly demoPersonas: readonly DemoPersona[] = [
    DEMO_PERSONAS.admin,
    DEMO_PERSONAS.user,
  ];

  protected async login(personaId?: DemoPersonaId): Promise<void> {
    this.loading.set(true);
    this.errorMessage.set(null);

    try {
      await this.auth.login(personaId);
      if (this.auth.isAuthenticated()) {
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
        await this.router.navigateByUrl(returnUrl);
      }
    } catch {
      this.errorMessage.set(
        'Não foi possível conectar ao servidor Keycloak. Verifique se o Docker está ativo em http://localhost:8080.',
      );
      this.loading.set(false);
    }
  }
}
