import { Injectable } from '@nestjs/common';

/**
 * ============================================
 * MOCK SERVICE - DO NOT MODIFY
 * ============================================
 *
 * This service simulates a legacy Bank Core system.
 * In production, this would make HTTP calls to an external API.
 */
@Injectable()
export class BankCoreService {
  private failureRate = 0.1;

  private readonly accounts = [
    { accountId: 'CHK-001', amount: 4250.75, currency: 'USD' },
    { accountId: 'SAV-001', amount: 12500.0, currency: 'USD' },
    { accountId: 'CHK-002', amount: 1850.3, currency: 'GBP' },
    { accountId: 'SAV-002', amount: 5200.0, currency: 'EUR' },
    { accountId: 'MMK-001', amount: 25000.0, currency: 'USD' },
    { accountId: 'CLOSED-001', amount: 0, currency: 'USD' },
    { accountId: 'OVERDRAWN-001', amount: -150.25, currency: 'USD' },
    { accountId: 'LEGACY-001', amount: '8500.00', currency: 'USD' },
    { accountId: 'LEGACY-002', amount: '1200.50', currency: 'GBP' },
    { accountId: 'LEGACY-003', amount: ' 500.25 ', currency: 'EUR' },
  ];

  /**
   * Fetches bank account balances with pagination.
   * 
   * @param page - Page number (1-indexed)
   * @param pageSize - Number of items per page (default: 3)
   */
  async getBalances(page: number = 1, pageSize: number = 3): Promise<any> {
    await this.delay(100);

    if (Math.random() < this.failureRate) {
      throw new Error('BANK_CORE_UNAVAILABLE: Service temporarily unavailable');
    }

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = this.accounts.slice(startIndex, endIndex);
    const totalPages = Math.ceil(this.accounts.length / pageSize);

    return {
      data: paginatedData,
      pagination: {
        page,
        pageSize,
        totalPages,
        totalItems: this.accounts.length,
        hasNextPage: page < totalPages,
      },
    };
  }

  setFailureRate(rate: number): void {
    this.failureRate = Math.max(0, Math.min(1, rate));
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
