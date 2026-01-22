/**
 * Authentication service for internal APIs.
 */
export declare class AuthService {
  /**
   * Retrieves an authentication token for accessing protected services.
   */
  getToken(): Promise<string>;

  /**
   * Validates a token.
   */
  validateToken(token: string): boolean;
}
