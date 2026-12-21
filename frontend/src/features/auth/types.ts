/** The signed-in user, as the API and the UI both use it. */
export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

/** What the API returns for login and register. The token never goes further than the BFF. */
export interface ApiAuthResult {
  user: AuthUser;
  token: string;
}

export type AuthMode = 'login' | 'register';

export interface AuthFields {
  email: string;
  password: string;
  /** Only used when registering. */
  name?: string;
}
