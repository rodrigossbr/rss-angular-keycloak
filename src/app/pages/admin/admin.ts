import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/auth';
import { I18nService } from '@core/services/i18n/i18n.service';
import { AppShell, TitleCaseCustomPipe } from '@shared/index';

@Component({
  selector: 'app-admin',
  imports: [MatIconModule, RouterLink, AppShell, TitleCaseCustomPipe],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Admin {
  protected readonly auth = inject(AuthService);
  protected readonly i18n = inject(I18nService);
}
