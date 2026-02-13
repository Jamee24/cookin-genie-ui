/**
 * Interface for the 'Auth' data
 */
export interface AuthEntity {
  username: string | number;
  password: string;
  roleId?: string | number;
  client_id?: string;
  grant_type?: string;
  scope?: string;
  client_secret?: string;
}

export interface Tokens {
  accessToken: string;
}
