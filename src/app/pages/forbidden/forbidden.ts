import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '@core/auth';
import { I18nService } from '@core/services/i18n/i18n.service';
import { AppShell } from '@shared/index';

@Component({
  selector: 'app-forbidden',
  imports: [MatIconModule, RouterLink, AppShell],
  templateUrl: './forbidden.html',
  styleUrl: './forbidden.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Forbidden {
  protected readonly auth = inject(AuthService);
  protected readonly i18n = inject(I18nService);
  private readonly route = inject(ActivatedRoute);

  protected readonly requiredRoles = this.route.snapshot.queryParamMap.get('required') ?? 'admin';

  protected async switchAccount(): Promise<void> {
    await this.auth.logout();
  }
}
