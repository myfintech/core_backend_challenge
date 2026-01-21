import { Injectable } from '@nestjs/common';
import { BankCoreService } from '../mock-services/bank-core.service';
import { InvestmentCoreService } from '../mock-services/investment-core.service';
import { ExchangeService } from '../mock-services/exchange.service';
import {
  NormalizedAsset,
  ValuationResponse,
  BankAccount,
  HoldingsResponse,
} from '../interfaces';

/**
 * ════════════════════════════════════════════════════════════════════════════
 * YOUR TASK: Implement this service
 * ════════════════════════════════════════════════════════════════════════════
 *
 * This service should calculate the total portfolio value by:
 * 1. Fetching data from BankCoreService and InvestmentCoreService
 * 2. Normalizing the responses into a common format
 * 3. Converting all values to the target currency
 * 4. Returning the total value and list of assets
 *
 * Run `npm test` to verify your implementation.
 */
@Injectable()
export class ValuationService {
  constructor(
    private readonly bankCoreService: BankCoreService,
    private readonly investmentCoreService: InvestmentCoreService,
    private readonly exchangeService: ExchangeService,
  ) {}

  /**
   * Calculates the total portfolio valuation in the specified target currency.
   *
   * @param targetCurrency - The currency code to convert all values to (e.g., 'USD', 'EUR')
   * @returns ValuationResponse containing the total value and individual assets
   */
  async getValuation(targetCurrency: string): Promise<ValuationResponse> {
    // TODO: Implement this method
    //
    // You'll need to:
    // - Fetch data from both services
    // - Normalize the data into NormalizedAsset[]
    // - Calculate the total value in the target currency
    // - Return a ValuationResponse
    //
    // Consider: performance, error cases, and data quality

    throw new Error('Not implemented - this is your task!');
  }

  /**
   * Normalizes bank account data into the common NormalizedAsset format.
   *
   * @param bankData - Raw data from BankCoreService.getBalances()
   * @returns Array of normalized assets
   */
  private normalizeBankAccounts(bankData: any): NormalizedAsset[] {
    // TODO: Implement this method
    //
    // Transform the bank data into NormalizedAsset[] format.
    // See src/interfaces/normalized-asset.interface.ts for the expected shape.

    throw new Error('Not implemented');
  }

  /**
   * Normalizes investment holdings into the common NormalizedAsset format.
   *
   * @param holdingsData - Raw data from InvestmentCoreService.getHoldings()
   * @returns Array of normalized assets
   */
  private normalizeHoldings(holdingsData: any): NormalizedAsset[] {
    // TODO: Implement this method
    //
    // Transform the holdings data into NormalizedAsset[] format.
    // Note: The holdings data has a different shape than bank data.

    throw new Error('Not implemented');
  }

  /**
   * Converts an asset's value to the target currency.
   *
   * @param asset - The asset to convert
   * @param targetCurrency - The currency to convert to
   * @returns The value of the asset in the target currency
   */
  private convertToTargetCurrency(
    asset: NormalizedAsset,
    targetCurrency: string,
  ): number {
    // TODO: Implement this method
    //
    // Use the exchangeService to convert the asset's value.

    throw new Error('Not implemented');
  }
}
