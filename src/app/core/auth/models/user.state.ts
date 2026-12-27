export interface KeycloakTokenClaims {
  readonly sub?: string;
  readonly iss?: string;
  readonly aud?: string | readonly string[];
  readonly azp?: string;
  readonly typ?: string;
  readonly iat?: number;
  readonly exp?: number;
  readonly preferred_username?: string;
  readonly email?: string;
  readonly email_verified?: boolean;
  readonly given_name?: string;
  readonly family_name?: string;
  readonly name?: string;
  readonly realm_access?: {
    readonly roles?: readonly string[];
  };
}

export interface UserState {
  id?: string;
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  roles: string[];
  isAuthenticated: boolean;
  tokenIssuedAt?: number;
  tokenExpiresAt?: number;
}
