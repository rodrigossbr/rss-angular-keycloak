export type AppLang = 'pt' | 'en';

export interface SecurityPolicyEntry {
  readonly label: string;
  readonly detail: string;
  readonly status: string;
}

export interface KeycloakDictionary {
  readonly langToggleAria: string;
  readonly langToggleTitle: string;
  readonly shell: {
    readonly mainNavAria: string;
    readonly navDashboard: string;
    readonly navTokens: string;
    readonly navAdmin: string;
    readonly themeToLight: string;
    readonly themeToDark: string;
    readonly accountMenuAria: string;
    readonly logoutAction: string;
    readonly allRightsReserved: string;
    readonly developedBy: string;
  };
  readonly login: {
    readonly subtitleBefore: string;
    readonly subtitleMiddle: string;
    readonly subtitleAfter: string;
    readonly redirectingBtn: string;
    readonly loginBtn: string;
    readonly errorBefore: string;
    readonly errorAfter: string;
    readonly credentialsTitlePrefix: string;
    readonly credentialsHint: string;
    readonly adminLabel: string;
    readonly userLabel: string;
    readonly userRoleHint: string;
    readonly cloudRunNote: string;
    readonly viewCodeGithub: string;
  };
  readonly dashboard: {
    readonly title: string;
    readonly descBefore: string;
    readonly descAfter: string;
    readonly inspectJwtBtn: string;
    readonly refreshingBtn: string;
    readonly refreshTokenBtn: string;
    readonly refreshUpdatedMsg: string;
    readonly refreshStillValidMsg: string;
    readonly identityTitle: string;
    readonly identitySubtitle: string;
    readonly authenticatedBadge: string;
    readonly formattedName: string;
    readonly username: string;
    readonly email: string;
    readonly realmRoles: string;
    readonly tokenLifecycleTitle: string;
    readonly tokenLifecycleSubtitle: string;
    readonly hasRoleAllowedBefore: string;
    readonly hasRoleAllowedAfter: string;
    readonly hasRoleAllowedDesc: string;
    readonly noAdminTitleBefore: string;
    readonly noAdminDescBefore: string;
    readonly noAdminDescMiddle: string;
    readonly noAdminDescAfter: string;
    readonly testAdminRouteBtn: string;
    readonly endpointsTitle: string;
    readonly endpointsSubtitleBefore: string;
    readonly endpointsSubtitleMiddle: string;
    readonly endpointsSubtitleAfter: string;
    readonly bearerInjectedBefore: string;
    readonly bearerInjectedAfter: string;
    readonly endpointsHintBefore: string;
    readonly endpointsHintMiddle: string;
    readonly endpointsHintAfter: string;
    readonly storeTitlePrefix: string;
    readonly storeSubtitleBefore: string;
    readonly storeSubtitleMiddle: string;
    readonly storeSubtitleAfter: string;
  };
  readonly tokens: {
    readonly title: string;
    readonly desc: string;
    readonly copiedBtn: string;
    readonly copyBtn: string;
    readonly refreshingBtn: string;
    readonly newTokenBtn: string;
    readonly encodedTitle: string;
    readonly encodedSubtitle: string;
    readonly decodedTitle: string;
    readonly decodedSubtitleBefore: string;
    readonly decodedSubtitleMiddle: string;
    readonly decodedSubtitleAfter: string;
  };
  readonly admin: {
    readonly title: string;
    readonly descBefore: string;
    readonly descMiddle1: string;
    readonly descMiddle2: string;
    readonly descAfter: string;
    readonly backDashboardBtn: string;
    readonly authorizedForPrefix: string;
    readonly authorizedDescBefore: string;
    readonly authorizedDescMiddle1: string;
    readonly authorizedDescMiddle2: string;
    readonly authorizedDescAfter: string;
    readonly checklistTitle: string;
    readonly checklistSubtitle: string;
    readonly checklistBadge: string;
    readonly policies: readonly SecurityPolicyEntry[];
  };
  readonly forbidden: {
    readonly badge: string;
    readonly title: string;
    readonly descBefore: string;
    readonly descAfter: string;
    readonly requiredRoleLabel: string;
    readonly currentRolesLabel: string;
    readonly backDashboardBtn: string;
    readonly switchAccountBtn: string;
  };
}

export const KEYCLOAK_DICTIONARY: Readonly<Record<AppLang, KeycloakDictionary>> = {
  pt: {
    langToggleAria: 'Alternar idioma para Inglês',
    langToggleTitle: 'Switch to English',
    shell: {
      mainNavAria: 'Navegação principal',
      navDashboard: 'Dashboard',
      navTokens: 'Token JWT',
      navAdmin: 'Admin',
      themeToLight: 'Alternar para tema claro',
      themeToDark: 'Alternar para tema escuro',
      accountMenuAria: 'Menu da conta',
      logoutAction: 'Sair / Trocar Conta (Keycloak)',
      allRightsReserved: 'Todos os direitos reservados.',
      developedBy: 'Desenvolvido por',
    },
    login: {
      subtitleBefore: 'Autenticação corporativa real com Angular 21, ',
      subtitleMiddle: ' (OIDC + PKCE S256), RBAC e estado reativo via ',
      subtitleAfter: '.',
      redirectingBtn: 'Redirecionando para o Keycloak...',
      loginBtn: 'Login com Keycloak (OIDC)',
      errorBefore: 'Não foi possível redirecionar para o Keycloak em ',
      errorAfter: '. Verifique se o servidor está ativo.',
      credentialsTitlePrefix: 'Credenciais de Teste no Keycloak',
      credentialsHint: 'Use na página de login do Keycloak',
      adminLabel: 'Admin:',
      userLabel: 'Usuário:',
      userRoleHint: 'user (testa 403)',
      cloudRunNote:
        'Servidor Keycloak hospedado no Google Cloud Run (Free Tier): o primeiro acesso após inatividade pode levar alguns segundos para acordar o container.',
      viewCodeGithub: 'Ver código no GitHub ↗',
    },
    dashboard: {
      title: 'Dashboard de Sessão OIDC',
      descBefore: 'Sessão ativa hidratada via JWT Claims e sincronizada entre abas com ',
      descAfter: '.',
      inspectJwtBtn: 'Inspecionar JWT',
      refreshingBtn: 'Renovando...',
      refreshTokenBtn: 'Renovar Token',
      refreshUpdatedMsg: 'Access Token renovado com sucesso e sincronizado no @rssbr/state-store!',
      refreshStillValidMsg: 'Token atual ainda está válido e não precisou ser renovado.',
      identityTitle: 'Identidade Autenticada',
      identitySubtitle: 'Extraída diretamente dos claims do JWT do Keycloak',
      authenticatedBadge: 'Autenticado',
      formattedName: 'Nome Formatado',
      username: 'Username',
      email: 'E-mail',
      realmRoles: 'Roles do Realm',
      tokenLifecycleTitle: 'Ciclo de Vida do Token & RBAC',
      tokenLifecycleSubtitle: 'Validade do Access Token e controle de acesso por role',
      hasRoleAllowedBefore: 'Diretiva ',
      hasRoleAllowedAfter: ' liberada',
      hasRoleAllowedDesc:
        'Seu usuário possui permissão administrativa para acessar o Console Admin.',
      noAdminTitleBefore: 'Perfil sem role ',
      noAdminDescBefore: 'O bloco ',
      noAdminDescMiddle: ' está oculto. Clique abaixo para testar o ',
      noAdminDescAfter: ' bloqueando a rota com HTTP 403.',
      testAdminRouteBtn: 'Testar Rota /admin (RBAC)',
      endpointsTitle: 'Endpoints OIDC Reais (Bearer Interceptor)',
      endpointsSubtitleBefore: 'Requisições HTTP reais para o Keycloak com ',
      endpointsSubtitleMiddle: ' via ',
      endpointsSubtitleAfter: '',
      bearerInjectedBefore: 'Header injetado pelo ',
      bearerInjectedAfter: ':',
      endpointsHintBefore:
        'Clique em um dos endpoints acima para consultar diretamente o servidor ',
      endpointsHintMiddle: ' com o JWT anexado pelo ',
      endpointsHintAfter: '.',
      storeTitlePrefix: 'Estado no',
      storeSubtitleBefore: 'Snapshot reativo persistido em ',
      storeSubtitleMiddle: ' com ',
      storeSubtitleAfter: '',
    },
    tokens: {
      title: 'Inspetor de Token JWT (OIDC)',
      desc: 'Visualize a estrutura completa do Access Token (Header, Payload e Assinatura) e os claims utilizados para autorização no frontend.',
      copiedBtn: 'Token Copiado!',
      copyBtn: 'Copiar JWT',
      refreshingBtn: 'Renovando...',
      newTokenBtn: 'Gerar Novo Token',
      encodedTitle: 'Access Token Codificado (Base64URL)',
      encodedSubtitle: 'Segmentos destacados: Header • Payload • Signature',
      decodedTitle: 'Claims Decodificados',
      decodedSubtitleBefore: 'Payload utilizado por ',
      decodedSubtitleMiddle: ' e ',
      decodedSubtitleAfter: '',
    },
    admin: {
      title: 'Console Administrativo (RBAC)',
      descBefore: 'Área restrita protegida por ',
      descMiddle1: ' exigindo a role ',
      descMiddle2: ' no realm ',
      descAfter: '.',
      backDashboardBtn: 'Voltar ao Dashboard',
      authorizedForPrefix: 'Acesso autorizado para',
      authorizedDescBefore: 'Sua sessão validou a role ',
      authorizedDescMiddle1: ' nos claims JWT e passou pelos guards ',
      authorizedDescMiddle2: ' e ',
      authorizedDescAfter: '.',
      checklistTitle: 'Checklist de Arquitetura de Segurança',
      checklistSubtitle: 'Controles OIDC/OAuth2 implementados neste starter enterprise',
      checklistBadge: '5 / 5 Ativos',
      policies: [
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
      ],
    },
    forbidden: {
      badge: 'HTTP 403 • Acesso Negado',
      title: 'Permissão Insuficiente (RBAC)',
      descBefore: 'O ',
      descAfter:
        ' bloqueou o acesso a esta rota porque seu perfil atual não possui a(s) role(s) exigida(s).',
      requiredRoleLabel: 'Role exigida pela rota',
      currentRolesLabel: 'Suas roles atuais',
      backDashboardBtn: 'Voltar ao Dashboard',
      switchAccountBtn: 'Trocar Conta no Keycloak',
    },
  },
  en: {
    langToggleAria: 'Switch language to Portuguese',
    langToggleTitle: 'Mudar para Português',
    shell: {
      mainNavAria: 'Main navigation',
      navDashboard: 'Dashboard',
      navTokens: 'JWT Token',
      navAdmin: 'Admin',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      accountMenuAria: 'Account menu',
      logoutAction: 'Sign Out / Switch Account (Keycloak)',
      allRightsReserved: 'All rights reserved.',
      developedBy: 'Developed by',
    },
    login: {
      subtitleBefore: 'Real enterprise authentication with Angular 21, ',
      subtitleMiddle: ' (OIDC + PKCE S256), RBAC, and reactive state via ',
      subtitleAfter: '.',
      redirectingBtn: 'Redirecting to Keycloak...',
      loginBtn: 'Sign in with Keycloak (OIDC)',
      errorBefore: 'Could not redirect to Keycloak at ',
      errorAfter: '. Please verify that the server is running.',
      credentialsTitlePrefix: 'Keycloak Test Credentials',
      credentialsHint: 'Use on the Keycloak login page',
      adminLabel: 'Admin:',
      userLabel: 'User:',
      userRoleHint: 'user (tests 403)',
      cloudRunNote:
        'Keycloak server hosted on Google Cloud Run (Free Tier): the first request after idle time may take a few seconds to wake up the container.',
      viewCodeGithub: 'View source on GitHub ↗',
    },
    dashboard: {
      title: 'OIDC Session Dashboard',
      descBefore: 'Active session hydrated from JWT Claims and synced across tabs via ',
      descAfter: '.',
      inspectJwtBtn: 'Inspect JWT',
      refreshingBtn: 'Refreshing...',
      refreshTokenBtn: 'Refresh Token',
      refreshUpdatedMsg: 'Access Token refreshed successfully and synced to @rssbr/state-store!',
      refreshStillValidMsg: 'Current token is still valid and did not require renewal.',
      identityTitle: 'Authenticated Identity',
      identitySubtitle: 'Extracted directly from Keycloak JWT claims',
      authenticatedBadge: 'Authenticated',
      formattedName: 'Formatted Name',
      username: 'Username',
      email: 'Email',
      realmRoles: 'Realm Roles',
      tokenLifecycleTitle: 'Token Lifecycle & RBAC',
      tokenLifecycleSubtitle: 'Access Token expiration and role-based access control',
      hasRoleAllowedBefore: 'Directive ',
      hasRoleAllowedAfter: ' enabled',
      hasRoleAllowedDesc: 'Your account has administrative privileges to access the Admin Console.',
      noAdminTitleBefore: 'Profile missing role ',
      noAdminDescBefore: 'The ',
      noAdminDescMiddle: ' block is hidden. Click below to test ',
      noAdminDescAfter: ' blocking the route with HTTP 403.',
      testAdminRouteBtn: 'Test /admin Route (RBAC)',
      endpointsTitle: 'Real OIDC Endpoints (Bearer Interceptor)',
      endpointsSubtitleBefore: 'Live HTTP requests to Keycloak with ',
      endpointsSubtitleMiddle: ' via ',
      endpointsSubtitleAfter: '',
      bearerInjectedBefore: 'Header injected by ',
      bearerInjectedAfter: ':',
      endpointsHintBefore: 'Click one of the endpoints above to query the live ',
      endpointsHintMiddle: ' server with the JWT attached by ',
      endpointsHintAfter: '.',
      storeTitlePrefix: 'State in',
      storeSubtitleBefore: 'Reactive snapshot persisted in ',
      storeSubtitleMiddle: ' with ',
      storeSubtitleAfter: '',
    },
    tokens: {
      title: 'JWT Token Inspector (OIDC)',
      desc: 'Inspect the complete Access Token structure (Header, Payload, and Signature) and the claims used for frontend authorization.',
      copiedBtn: 'Token Copied!',
      copyBtn: 'Copy JWT',
      refreshingBtn: 'Refreshing...',
      newTokenBtn: 'Force New Token',
      encodedTitle: 'Encoded Access Token (Base64URL)',
      encodedSubtitle: 'Highlighted segments: Header • Payload • Signature',
      decodedTitle: 'Decoded Claims',
      decodedSubtitleBefore: 'Payload consumed by ',
      decodedSubtitleMiddle: ' and ',
      decodedSubtitleAfter: '',
    },
    admin: {
      title: 'Admin Console (RBAC)',
      descBefore: 'Restricted area protected by ',
      descMiddle1: ' requiring the ',
      descMiddle2: ' role in realm ',
      descAfter: '.',
      backDashboardBtn: 'Back to Dashboard',
      authorizedForPrefix: 'Access authorized for',
      authorizedDescBefore: 'Your session verified the ',
      authorizedDescMiddle1: ' role in JWT claims and passed both ',
      authorizedDescMiddle2: ' and ',
      authorizedDescAfter: '.',
      checklistTitle: 'Security Architecture Checklist',
      checklistSubtitle: 'OIDC/OAuth2 controls implemented in this enterprise starter',
      checklistBadge: '5 / 5 Active',
      policies: [
        {
          label: 'Authorization Code Flow + PKCE (S256)',
          detail: 'Secure code exchange without exposing a client secret in the browser.',
          status: 'Active',
        },
        {
          label: 'Silent SSO Check (iframe)',
          detail: 'Transparent session validation via public/silent-check-sso.html.',
          status: 'Active',
        },
        {
          label: 'Route RBAC (roleGuard) & Template (*appHasRole)',
          detail: 'Declarative access enforcement with automatic redirect to /forbidden (403).',
          status: 'Active',
        },
        {
          label: 'HTTP Bearer Interceptor',
          detail: 'Automatically attaches Authorization: Bearer <token> to OIDC /userinfo.',
          status: 'Active',
        },
        {
          label: 'Persistence & Cross-Tab Sync (@rssbr/state-store)',
          detail: 'Real-time synchronization of identity and theme across open tabs.',
          status: 'Active',
        },
      ],
    },
    forbidden: {
      badge: 'HTTP 403 • Access Denied',
      title: 'Insufficient Permissions (RBAC)',
      descBefore: 'The ',
      descAfter:
        ' blocked access to this route because your current profile lacks the required role(s).',
      requiredRoleLabel: 'Role required by route',
      currentRolesLabel: 'Your current roles',
      backDashboardBtn: 'Back to Dashboard',
      switchAccountBtn: 'Switch Account in Keycloak',
    },
  },
};
