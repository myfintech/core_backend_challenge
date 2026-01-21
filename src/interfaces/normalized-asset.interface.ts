/**
 * A normalized representation of any asset.
 * This is the target format for your implementation.
 */
export interface NormalizedAsset {
  source: 'bank' | 'investment';
  identifier: string;
  amount: number;
  currency: string;
}

/**
 * The response format for the valuation endpoint.
 */
export interface ValuationResponse {
  targetCurrency: string;
  totalValue: number;
  assets: NormalizedAsset[];
}
