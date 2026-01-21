import { Module } from '@nestjs/common';
import { BankCoreService } from './bank-core.service';
import { InvestmentCoreService } from './investment-core.service';
import { ExchangeService } from './exchange.service';

/**
 * Module containing all mock external services.
 * These services simulate legacy core systems and external APIs.
 */
@Module({
  providers: [BankCoreService, InvestmentCoreService, ExchangeService],
  exports: [BankCoreService, InvestmentCoreService, ExchangeService],
})
export class MockServicesModule {}
