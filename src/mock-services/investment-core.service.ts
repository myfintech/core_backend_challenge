/**
 * @see API_DOCUMENTATION.md for usage details
 * @module mock-services
 */
import { Injectable } from '@nestjs/common';
import { AuthService } from './auth.service';

import { InvestmentCoreService as _InvestmentCoreService } from '../../lib/investment-core.service';

@Injectable()
export class InvestmentCoreService {
  private _impl: any;

  constructor(private readonly authService: AuthService) {
    this._impl = new _InvestmentCoreService(authService);
  }

  getHoldings(token: string): Promise<any> {
    return this._impl.getHoldings(token);
  }

  setFailureRate(rate: number): void {
    return this._impl.setFailureRate(rate);
  }
}
