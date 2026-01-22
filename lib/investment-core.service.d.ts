import { AuthService } from './auth.service';

/**
 * Legacy Investment Core system service.
 * Requires authentication.
 */
export declare class InvestmentCoreService {
  constructor(authService: AuthService);

  /**
   * Fetches investment holdings for the authenticated user.
   * @param token - Authentication token from AuthService.getToken()
   */
  getHoldings(token: string): Promise<any>;

  /**
   * Sets failure rate for testing.
   */
  setFailureRate(rate: number): void;
}
