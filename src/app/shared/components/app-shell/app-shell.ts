import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@core/auth';
import { ThemeService } from '@core/services/theme/theme.service';
import { environment } from '@env/environment';
import { RssI18nTranslatePipe, RssI18nTranslateService } from '@rssbr/i18n-translate';
import { TitleCaseCustomPipe } from '../../pipes';

@Component({
  selector: 'app-shell',
  imports: [
    NgOptimizedImage,
    RouterLink,
    RouterLinkActive,
    MatIconModule,
    MatMenuModule,
    RssI18nTranslatePipe,
    TitleCaseCustomPipe,
  ],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShell {
  protected readonly auth = inject(AuthService);
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(RssI18nTranslateService);

  protected readonly appVersion = environment.version;
  protected readonly realmName = environment.keycloak.realm;
  protected readonly currentYear = new Date().getFullYear();

  protected async logout(): Promise<void> {
    await this.auth.logout();
  }
}
