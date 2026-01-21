import { Injectable } from '@nestjs/common';

/**
 * ============================================
 * MOCK SERVICE - DO NOT MODIFY
 * ============================================
 *
 * This service simulates a legacy Investment Core system.
 * In production, this would make HTTP calls to an external API.
 *
 * Note: This service returns data in a different shape than BankCoreService.
 * Hint: Check src/interfaces for the typed representation of this data.
 */
@Injectable()
export class InvestmentCoreService {
  private failureRate = 0.1;

  /**
   * Fetches all investment holdings for the user.
   * Simulates network delay.
   */
  async getHoldings(): Promise<any> {
    await this.delay(150);

    if (Math.random() < this.failureRate) {
      throw new Error(
        'INVESTMENT_CORE_UNAVAILABLE: Service temporarily unavailable',
      );
    }

    return {
      data: {
        BTC: 0.85,
        ETH: 12.5,
        DOGE: 0,
        SOL: '45.75',
        ADA: '1500',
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
