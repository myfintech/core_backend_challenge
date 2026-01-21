import { Injectable } from '@nestjs/common';

/**
 * ============================================
 * MOCK SERVICE - DO NOT MODIFY
 * ============================================
 *
 * Authentication service for internal APIs.
 */
@Injectable()
export class AuthService {
  private readonly validToken = 'inv_token_2024_secure';

  /**
   * Retrieves an authentication token for accessing protected services.
   * Tokens are valid for the duration of the request.
   */
  async getToken(): Promise<string> {
    await this.delay(50);
    return this.validToken;
  }

  /**
   * Validates a token. Used internally by other services.
   */
  validateToken(token: string): boolean {
    return token === this.validToken;
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
