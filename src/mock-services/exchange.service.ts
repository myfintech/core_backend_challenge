import { Injectable } from '@nestjs/common';

/**
 * ============================================
 * MOCK SERVICE - DO NOT MODIFY
 * ============================================
 *
 * This service provides exchange rates for currency conversion.
 */
@Injectable()
export class ExchangeService {
  private readonly ratesInUsd: Record<string, number> = {
    USD: 1.0,
    GBP: 1.27,
    EUR: 1.08,
    BTC: 43250.0,
    ETH: 2280.0,
    DOGE: 0.08,
    SOL: 95.5,
    ADA: 0.45,
  };

  /**
   * Gets the exchange rate to convert from one currency to another.
   *
   * @param from - The source currency code
   * @param to - The target currency code
   * @returns The exchange rate (multiply source amount by this rate)
   * @throws Error if either currency is not supported
   */
  getRate(from: string, to: string): number {
    const fromRate = this.ratesInUsd[from.toUpperCase()];
    const toRate = this.ratesInUsd[to.toUpperCase()];

    if (fromRate === undefined) {
      throw new Error(`Unsupported currency: ${from}`);
    }
    if (toRate === undefined) {
      throw new Error(`Unsupported currency: ${to}`);
    }

    return fromRate / toRate;
  }

  /**
   * Returns a list of supported currency codes.
   */
  getSupportedCurrencies(): string[] {
    return Object.keys(this.ratesInUsd);
  }
}
