/**
 * Legacy Bank Core system service.
 */
export declare class BankCoreService {
  /**
   * Fetches bank account balances with pagination.
   * @param page - Page number (1-indexed)
   * @param pageSize - Number of items per page
   */
  getBalances(page?: number, pageSize?: number): Promise<any>;

  /**
   * Sets failure rate for testing.
   */
  setFailureRate(rate: number): void;
}
