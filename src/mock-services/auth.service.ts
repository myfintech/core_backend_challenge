/**
 * @see API_DOCUMENTATION.md for usage details
 * @module mock-services
 */
import { Injectable } from '@nestjs/common';

import { AuthService as _AuthService } from '../../lib/auth.service';

@Injectable()
export class AuthService {
  private _impl = new _AuthService();

  getToken(): Promise<string> {
    return this._impl.getToken();
  }

  validateToken(token: string): boolean {
    return this._impl.validateToken(token);
  }
}
