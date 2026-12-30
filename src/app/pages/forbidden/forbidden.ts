import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '@core/auth';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';
import { AppShell } from '@shared/index';

@Component({
  selector: 'app-forbidden',
  imports: [MatIconModule, RouterLink, RssI18nTranslatePipe, AppShell],
  templateUrl: './forbidden.html',
  styleUrl: './forbidden.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Forbidden {
  protected readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);

  protected readonly requiredRoles = this.route.snapshot.queryParamMap.get('required') ?? 'admin';

  protected async switchAccount(): Promise<void> {
    await this.auth.logout();
  }
}
