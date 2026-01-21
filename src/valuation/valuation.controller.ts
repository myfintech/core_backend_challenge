import { Controller, Get, Param } from '@nestjs/common';
import { ValuationService } from './valuation.service';
import { ValuationResponse } from '../interfaces';

/**
 * ============================================
 * YOUR TASK: Complete this controller
 * ============================================
 * 
 * The endpoint structure is provided for you.
 * You need to implement the ValuationService methods.
 */
@Controller('valuation')
export class ValuationController {
  constructor(private readonly valuationService: ValuationService) {}

  /**
   * GET /valuation/:targetCurrency
   * 
   * Returns the user's total portfolio value converted to the specified currency.
   * 
   * @param targetCurrency - The currency code to convert values to (e.g., 'USD', 'EUR', 'GBP')
   * @returns ValuationResponse with total value and breakdown of assets
   * 
   * Example: GET /valuation/USD
   * Response: {
   *   "targetCurrency": "USD",
   *   "totalValue": 5123.45,
   *   "assets": [
   *     { "source": "bank", "identifier": "A1", "amount": 1250.50, "currency": "USD" },
   *     { "source": "bank", "identifier": "A2", "amount": 300.00, "currency": "GBP" },
   *     { "source": "investment", "identifier": "BTC", "amount": 0.05, "currency": "BTC" },
   *     { "source": "investment", "identifier": "ETH", "amount": 1.2, "currency": "ETH" }
   *   ]
   * }
   */
  @Get(':targetCurrency')
  async getValuation(
    @Param('targetCurrency') targetCurrency: string,
  ): Promise<ValuationResponse> {
    return this.valuationService.getValuation(targetCurrency.toUpperCase());
  }
}
