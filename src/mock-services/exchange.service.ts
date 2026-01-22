/**
 * @see API_DOCUMENTATION.md for usage details
 * @module mock-services
 */
import { Injectable } from '@nestjs/common';

import { ExchangeService as _ExchangeService } from '../../lib/exchange.service';

@Injectable()
export class ExchangeService {
  private _impl = new _ExchangeService();

  getRate(from: string, to: string): any {
    return this._impl.getRate(from, to);
  }

  getSupportedCurrencies(): any {
    return this._impl.getSupportedCurrencies();
  }
}
