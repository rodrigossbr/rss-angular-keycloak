import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@core/auth';
import { ThemeService } from '@core/services/theme/theme.service';
import { environment } from '@env/environment';
import { TitleCaseCustomPipe } from '../../pipes';

@Component({
  selector: 'app-shell',
  imports: [
    NgOptimizedImage,
    RouterLink,
    RouterLinkActive,
    MatIconModule,
    MatMenuModule,
    TitleCaseCustomPipe,
  ],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShell {
  protected readonly auth = inject(AuthService);
  protected readonly theme = inject(ThemeService);
  private readonly router = inject(Router);

  protected readonly appVersion = environment.version;
  protected readonly currentYear = new Date().getFullYear();

  protected async logout(): Promise<void> {
    await this.auth.logout();
    await this.router.navigate(['/login']);
  }

  protected async switchDemoPersona(personaId: 'admin' | 'user'): Promise<void> {
    if (!this.auth.isDemoMode) {
      return;
    }
    await this.auth.login(personaId);
    await this.router.navigate(['/dashboard']);
  }
}
