import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '@core/auth';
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
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly requiredRoles =
    this.route.snapshot.queryParamMap.get('required') ?? 'admin';

  protected async switchToAdminDemo(): Promise<void> {
    if (!this.auth.isDemoMode) {
      return;
    }
    await this.auth.login('admin');
    await this.router.navigate(['/admin']);
  }
}
