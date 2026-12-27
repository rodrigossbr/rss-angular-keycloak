import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/auth';
import { AppShell, TitleCaseCustomPipe } from '@shared/index';

interface SecurityPolicyItem {
  readonly label: string;
  readonly detail: string;
  readonly status: string;
}

@Component({
  selector: 'app-admin',
  imports: [MatIconModule, RouterLink, AppShell, TitleCaseCustomPipe],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Admin {
  protected readonly auth = inject(AuthService);

  protected readonly policies: readonly SecurityPolicyItem[] = [
    {
      label: 'Authorization Code Flow + PKCE (S256)',
      detail: 'Troca segura de código sem expor client secret no navegador.',
      status: 'Ativo',
    },
    {
      label: 'Silent SSO Check (iframe)',
      detail: 'Validação transparente de sessão via public/silent-check-sso.html.',
      status: 'Ativo',
    },
    {
      label: 'RBAC por Rota (roleGuard) & Template (*appHasRole)',
      detail: 'Bloqueio declarativo com redirecionamento automático para /forbidden (403).',
      status: 'Ativo',
    },
    {
      label: 'HTTP Bearer Interceptor',
      detail: 'Anexa Authorization: Bearer <token> automaticamente no endpoint OIDC /userinfo.',
      status: 'Ativo',
    },
    {
      label: 'Persistência & Cross-Tab Sync (@rssbr/state-store)',
      detail: 'Sincronização de identidade e tema entre abas abertas em tempo real.',
      status: 'Ativo',
    },
  ];
}
