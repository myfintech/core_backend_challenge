/**
 * Represents the response shape from the InvestmentCoreService.
 * The data property contains a map of asset symbols to quantities.
 */
export interface HoldingsResponse {
  data: Record<string, number>;
}

/**
 * Represents a single investment holding after extraction.
 */
export interface Holding {
  symbol: string;
  quantity: number;
}
