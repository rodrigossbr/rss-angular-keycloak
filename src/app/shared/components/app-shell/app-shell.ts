import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@core/auth';
import { I18nService } from '@core/services/i18n/i18n.service';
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
  protected readonly i18n = inject(I18nService);

  protected readonly appVersion = environment.version;
  protected readonly realmName = environment.keycloak.realm;
  protected readonly currentYear = new Date().getFullYear();

  protected async logout(): Promise<void> {
    await this.auth.logout();
  }
}
