import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { BankCoreService } from './bank-core.service';
import { InvestmentCoreService } from './investment-core.service';
import { ExchangeService } from './exchange.service';

/**
 * Module containing all mock external services.
 */
@Module({
  providers: [AuthService, BankCoreService, InvestmentCoreService, ExchangeService],
  exports: [AuthService, BankCoreService, InvestmentCoreService, ExchangeService],
})
export class MockServicesModule {}
