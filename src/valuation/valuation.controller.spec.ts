import { Test, TestingModule } from '@nestjs/testing';
import { ValuationController } from './valuation.controller';
import { ValuationService } from './valuation.service';
import { AuthService } from '../mock-services/auth.service';
import { BankCoreService } from '../mock-services/bank-core.service';
import { InvestmentCoreService } from '../mock-services/investment-core.service';
import { ExchangeService } from '../mock-services/exchange.service';

describe('ValuationController', () => {
  let controller: ValuationController;
  let bankCoreService: BankCoreService;
  let investmentCoreService: InvestmentCoreService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ValuationController],
      providers: [
        ValuationService,
        AuthService,
        BankCoreService,
        InvestmentCoreService,
        ExchangeService,
      ],
    }).compile();

    controller = module.get<ValuationController>(ValuationController);
    bankCoreService = module.get<BankCoreService>(BankCoreService);
    investmentCoreService = module.get<InvestmentCoreService>(
      InvestmentCoreService,
    );

    bankCoreService.setFailureRate(0);
    investmentCoreService.setFailureRate(0);
  });

  describe('GET /valuation/:targetCurrency', () => {
    it('should return valuation for USD', async () => {
      const result = await controller.getValuation('USD');

      expect(result.targetCurrency).toBe('USD');
      expect(typeof result.totalValue).toBe('number');
      expect(Array.isArray(result.assets)).toBe(true);
    });

    it('should handle lowercase currency codes', async () => {
      const result = await controller.getValuation('usd');

      expect(result.targetCurrency).toBe('USD');
    });
  });
});
