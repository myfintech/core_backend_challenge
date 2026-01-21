/**
 * A normalized representation of any asset (bank balance or investment).
 * Use this interface to unify different data shapes into a common format.
 * 
 * Example:
 * - Bank account: { source: 'bank', identifier: 'A1', amount: 1250.50, currency: 'USD' }
 * - Crypto holding: { source: 'investment', identifier: 'BTC', amount: 0.05, currency: 'BTC' }
 */
export interface NormalizedAsset {
  source: 'bank' | 'investment';
  identifier: string;
  amount: number;
  currency: string;
}

/**
 * The response DTO for the valuation endpoint.
 */
export interface ValuationResponse {
  targetCurrency: string;
  totalValue: number;
  assets: NormalizedAsset[];
}
