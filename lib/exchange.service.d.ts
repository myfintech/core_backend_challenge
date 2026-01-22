/**
 * Currency exchange rate service.
 */
export declare class ExchangeService {
  /**
   * Gets the exchange rate between two currencies.
   * @param from - Source currency code
   * @param to - Target currency code
   * @returns Exchange rate multiplier
   */
  getRate(from: string, to: string): number;

  /**
   * Returns list of supported currency codes.
   */
  getSupportedCurrencies(): string[];
}
