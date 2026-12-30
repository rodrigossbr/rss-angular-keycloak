import { RssI18nDictionary } from '@rssbr/i18n-translate';

export default class KeycloakPtDictionary implements RssI18nDictionary {
  public getValues() {
    return {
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
        error:
          'Não foi possível redirecionar para o Keycloak em {{url}}. Verifique se o servidor está ativo.',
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
        refreshUpdatedMsg:
          'Access Token renovado com sucesso e sincronizado no @rssbr/state-store!',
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
        bearerInjectedBefore: 'Header injetado pelo ',
        bearerInjectedAfter: ':',
        endpointsHintBefore:
          'Clique em um dos endpoints acima para consultar diretamente o servidor ',
        endpointsHintMiddle: ' com o JWT anexado pelo ',
        endpointsHintAfter: '.',
        storeTitlePrefix: 'Estado no',
        storeSubtitleBefore: 'Snapshot reativo persistido em ',
        storeSubtitleMiddle: ' com ',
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
        policies: {
          pkce: {
            label: 'Authorization Code Flow + PKCE (S256)',
            detail: 'Troca segura de código sem expor client secret no navegador.',
            status: 'Ativo',
          },
          silentSso: {
            label: 'Silent SSO Check (iframe)',
            detail: 'Validação transparente de sessão via public/silent-check-sso.html.',
            status: 'Ativo',
          },
          rbac: {
            label: 'RBAC por Rota (roleGuard) & Template (*appHasRole)',
            detail: 'Bloqueio declarativo com redirecionamento automático para /forbidden (403).',
            status: 'Ativo',
          },
          bearer: {
            label: 'HTTP Bearer Interceptor',
            detail:
              'Anexa Authorization: Bearer <token> automaticamente no endpoint OIDC /userinfo.',
            status: 'Ativo',
          },
          stateStore: {
            label: 'Persistência & Cross-Tab Sync (@rssbr/state-store)',
            detail: 'Sincronização de identidade e tema entre abas abertas em tempo real.',
            status: 'Ativo',
          },
        },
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
    } as const;
  }
}

export type KeycloakPtValues = ReturnType<KeycloakPtDictionary['getValues']>;

declare module '@rssbr/i18n-translate' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface RssI18nSchema extends KeycloakPtValues {}
}
