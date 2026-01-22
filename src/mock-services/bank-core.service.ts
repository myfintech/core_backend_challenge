/**
 * @see API_DOCUMENTATION.md for usage details
 * @module mock-services
 */
import { Injectable } from '@nestjs/common';

import { BankCoreService as _BankCoreService } from '../../lib/bank-core.service';

@Injectable()
export class BankCoreService {
  private _impl = new _BankCoreService();

  getBalances(page?: number, pageSize?: number): Promise<any> {
    return this._impl.getBalances(page, pageSize);
  }

  setFailureRate(rate: number): void {
    return this._impl.setFailureRate(rate);
  }
}
