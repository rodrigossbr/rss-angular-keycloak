import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/auth';
import { RssI18nTranslatePipe } from '@rssbr/i18n-translate';
import { AppShell, TitleCaseCustomPipe } from '@shared/index';

@Component({
  selector: 'app-admin',
  imports: [MatIconModule, RouterLink, RssI18nTranslatePipe, AppShell, TitleCaseCustomPipe],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Admin {
  protected readonly auth = inject(AuthService);

  protected readonly policyKeys = [
    {
      id: 'pkce',
      labelKey: 'admin.policies.pkce.label',
      detailKey: 'admin.policies.pkce.detail',
      statusKey: 'admin.policies.pkce.status',
    },
    {
      id: 'silentSso',
      labelKey: 'admin.policies.silentSso.label',
      detailKey: 'admin.policies.silentSso.detail',
      statusKey: 'admin.policies.silentSso.status',
    },
    {
      id: 'rbac',
      labelKey: 'admin.policies.rbac.label',
      detailKey: 'admin.policies.rbac.detail',
      statusKey: 'admin.policies.rbac.status',
    },
    {
      id: 'bearer',
      labelKey: 'admin.policies.bearer.label',
      detailKey: 'admin.policies.bearer.detail',
      statusKey: 'admin.policies.bearer.status',
    },
    {
      id: 'stateStore',
      labelKey: 'admin.policies.stateStore.label',
      detailKey: 'admin.policies.stateStore.detail',
      statusKey: 'admin.policies.stateStore.status',
    },
  ] as const;
}
